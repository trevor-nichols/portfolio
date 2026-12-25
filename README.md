# trevor-nichols.com

My personal site. One page of words and one small picture that redraws itself as you read.

The pictures are 16×16 sprites from [Atlas v1](https://github.com/trevor-nichols/atlas-sprites), an image model I trained from scratch. When you hover a link, the browser replays the path from noise to a finished sprite. It doesn't run the model.

## Run it

```sh
npm install
npm run dev
```

Then open http://localhost:3000.

## Change it

- **Words and links:** `app/page.tsx`
- **Captions, and which sprite goes with which phrase:** `lib/pictures.ts`
- **Look:** `app/globals.css`

A `<Phrase>` with an `href` is a link. Leave `href` off for work that has nowhere to link to yet.

## Add a sprite

Draw one in [Sprite Studio](https://huggingface.co/spaces/trevor-nichols/atlas-sprite-studio), then add it to the set:

```sh
pip install pillow
python scripts/add_sprite.py my-sprite.png name
```

Then use `name` in `lib/pictures.ts`.

## Credits

Atlas v1 learned from [Pixel Art Atlas](https://huggingface.co/datasets/Angais/pixel-art-atlas-1.4m), a dataset created and released by Angais.
