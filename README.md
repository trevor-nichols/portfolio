# trevor-nichols.com

My personal site. One page of words and one small picture that redraws itself as you read.

The pictures are 16×16 sprites from [Atlas v1](https://github.com/trevor-nichols/atlas-sprites), an image model I trained from scratch. Select the sprite to see the next one, or hover over a project link. The browser replays the transition from noise to a finished sprite. It doesn't run the model.

## Run it

```sh
npm ci
npm run dev
```

Then open http://localhost:3000.

## Change it

- **Words and links:** `app/page.tsx`
- **Sprite descriptions and link assignments:** `lib/pictures.ts`
- **Look:** `app/globals.css`

Use `<Phrase id="atlas" href="…">` to connect a link to a sprite. Use plain text for work that has no public link yet.

## GitHub Pages

The [workflow](.github/workflows/pages.yml) runs manually. A push alone won't publish the site.

1. In repository Settings → Pages, select GitHub Actions as the source.
2. Run “Publish portfolio to GitHub Pages” from Actions on `main`. The workflow gets the base path from Pages and exports the site to `out/`.
3. [Verify the domain in GitHub](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) using the TXT record in Vercel DNS. Set the custom domain to `trevor-nichols.com` in the repository’s Pages settings. Rerun the workflow so assets load from the domain root.
4. Update the apex records in [Vercel DNS](https://vercel.com/docs/domains/managing-dns-records) to [GitHub’s current Pages addresses](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Point `www` to `trevor-nichols.github.io` with a CNAME. Preserve unrelated records. Once the certificate is available, enable Enforce HTTPS and check both names.

For a local export, run `PAGES_BASE_PATH="" npm run build` for the domain or `PAGES_ORIGIN=https://trevor-nichols.github.io PAGES_BASE_PATH=/portfolio npm run build` for the project path. Without this variable, the normal Next.js build and start scripts still work.

## Add a sprite

Draw one in [Sprite Studio](https://huggingface.co/spaces/trevor-nichols/atlas-sprite-studio), then add it to the set:

```sh
pip install pillow
python scripts/add_sprite.py my-sprite.png name
```

Then use `name` in `lib/pictures.ts`.

## Credits

Atlas v1 learned from [Pixel Art Atlas](https://huggingface.co/datasets/Angais/pixel-art-atlas-1.4m), a dataset created and released by Angais.
