# Deploy

Not published yet: it needs an address. The rest is here.

The page is a small container with Caddy that serves `public/` on port 3000. It keeps no data, so it needs no backup, and it has no secrets. HTTPS is added by the Caddy that all the apps on the VPS share. The rules for an app there are in `docs/apps.md` of vps-ops.

To try the same container on this computer: `docker compose up -d --build --wait`, then http://localhost:3400.

## The first time

1. **Address:** create the DNS record for it, pointing to the VPS.
2. **On the VPS**, as `deploy`:

   ```sh
   git clone https://github.com/lopezjuanma96/portfolio.git ~/portfolio
   cd ~/portfolio
   echo 'COMPOSE_FILE=compose.yml:deploy/compose.vps.yml' > .env
   docker compose up -d --build --wait
   curl http://127.0.0.1:3400/healthz    # ok
   ```

   With that `.env`, every `docker compose` in the folder also uses the VPS file. Without it the page leaves the shared network and the address gives a 502.
3. **In vps-ops**, add `conf/sites/portfolio.caddy` with the real address. Pushing it to `main` there puts the page online:

   ```caddy
   the.address {
   	encode zstd gzip
   	reverse_proxy portfolio:3000 {
   		flush_interval -1
   	}
   }
   ```
4. **Also in vps-ops:** the hook `apps/portfolio.sh`, a line in the README inventory, and port 3400 as taken.
5. **On GitHub**, change the website of this repository to the new address. It still has the one from GitHub Pages.

## A new version

Once `main` has passed Check, on the VPS:

```sh
cd ~/portfolio && git pull --ff-only && docker compose up -d --build --wait
```

To go back: `git switch --detach <commit>` and the same `docker compose` command. Return with `git switch main`.

Nothing is deployed on the day of an event of another app on the VPS.
