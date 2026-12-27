# 部署过程与运维说明

ha-house3d（Home Suite）是纯静态站点：无后端、无数据库、无构建步骤。
`public/` 目录即站点根目录，部署 = 把它放到任意静态托管上。

线上参考部署：https://su.dawinai.com
（服务器上 nginx 监听本地端口，Cloudflare Tunnel 对外提供域名与 HTTPS）。

> 本文中的服务器地址、路径、域名均为占位符示例，按你的环境替换；
> 不要把真实 IP、密码、密钥、token 写进仓库。

## 1. 本地预览

```bash
git clone https://github.com/jeffreyrobeson/ha-house3d.git
cd ha-house3d/public
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

验证关键页：`/`（首页）、`/advanced/aojing.html`（全屋漫游）、
`/advanced/person.html`（小人漫游）、`/designer/aojing-06.html`（装修设计）。

## 2. 服务器部署（nginx）

把 `public/` 同步到服务器 webroot，例如 `/var/www/home-suite`：

```bash
rsync -az --delete public/ user@<server>:/var/www/home-suite/
```

nginx 站点配置示例（仅监听本机，由 Tunnel 或反代对外）：

```nginx
server {
    listen 127.0.0.1:18087;
    server_name su.example.com;

    root /var/www/home-suite;
    index index.html;

    # HTML 不缓存，保证更新立即可见
    location ~* \.html$ {
        add_header Cache-Control "no-cache";
    }

    # 静态资源长缓存，更新时靠版本号参数刷新
    location ~* \.(js|css|webp|jpg|png|mp4)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    location / {
        try_files $uri $uri/ =404;
    }
}
```

```bash
sudo nginx -t && sudo systemctl reload nginx
curl -I http://127.0.0.1:18087/   # 应返回 200
```

注意：宝塔面板等环境中 vhost 配置目录不同（如
`/www/server/panel/vhost/nginx/`），且 nginx 可能因上游域名解析失败
在开机时启动失败，排查时先看 `nginx -t` 与 error log。

## 3. Cloudflare Tunnel 接入（可选）

没有公网 IP 或不想开端口时，用 Cloudflare Tunnel 把域名指向本机 nginx：

1. Cloudflare Zero Trust → Networks → Tunnels → 新建/选择隧道
2. Public Hostname：子域名 `su`，域名选你的域名，
   Service Type `HTTP`，URL `localhost:18087`
3. 服务器上运行 connector：

```bash
cloudflared tunnel --no-autoupdate run --token <TUNNEL_TOKEN>
# 或用配置文件方式，ingress 示例：
```

```yaml
# ~/.cloudflared/config.yml
tunnel: <TUNNEL_ID>
credentials-file: /root/.cloudflared/<TUNNEL_ID>.json
ingress:
  - hostname: su.example.com
    service: http://localhost:18087
  - service: http_status:404
```

要点：

- cloudflared 配置里要用隧道 **ID**，不能用隧道名。
- 若同一台机器有两份 cloudflared 配置（如 `/root/.cloudflared/` 与
  `/etc/cloudflared/`），改 ingress 时两份要同步，避免重启后回滚。
- 域名所在 zone 若不在你可操作的 Cloudflare 账号，需域名持有人
  自行添加 CNAME 指向 `<TUNNEL_ID>.cfargotunnel.com`。
- Tunnel 对长连接/大文件有超时限制；本站为静态文件，无此问题。

## 4. 更新同步流程

源码以本仓库为准。线上更新：

```bash
# 1. 本地改完先预览验证
cd public && python3 -m http.server 8080

# 2. 同步到服务器 webroot
rsync -az --delete public/ user@<server>:/var/www/home-suite/

# 3. 通过公开域名验证（不要只看 200，要看实际渲染）
curl -I https://su.example.com/
# 浏览器强刷（Ctrl+F5）打开首页与改动页确认
```

编辑约定（与 README 一致）：

- 空间/家具编辑在「装修设计」（`designer/`）里做；
  House 3D 里的编辑同步时会被覆盖。
- 「样板间体验」入口已移除，不要加回。

## 5. 缓存注意事项

- 静态更新后「看不到变化」多半是缓存：先强刷，或给资源链接加
  版本号参数（如 `suite.js?v=20261227`）验证服务器内容已更新。
- 上面的 nginx 示例已让 HTML 不缓存、资源长缓存；
  改 JS/CSS 后记得同步更新引用处的版本号。
- 验证部署时通过**公开域名**打开实际页面检查渲染，
  不要仅凭 HTTP 200 或服务器本地 curl 就宣布完成。

## 6. 资源与体积

- 仓库约 100MB、600+ 文件，其中 `advanced/` 约 41MB、
  `designer/` 约 30MB；最大单文件 `advanced/real/tour.mp4` 约 18MB
  （低于 GitHub 100MB 单文件上限，无需 Git LFS）。
- 实景帧为 webp，新增时保持压缩，避免仓库膨胀。

## 7. 安全

- 本站无后端与登录，部署时不要把管理面板/调试服务暴露在公网；
  nginx 建议只监听本机，经 Tunnel 或带鉴权的反代对外。
- 推送前做 secret 扫描（key/password/token 模式），
  真实地址、密码、密钥一律不进仓库，文档用占位符。
