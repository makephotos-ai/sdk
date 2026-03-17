# MakePhotos SDK

Official SDK for [MakePhotos AI](https://makephotos.ai) — generate studio-quality photos with AI.

## Installation

```bash
npm install makephotos
```

## Quick Start

```typescript
import MakePhotos from 'makephotos';

const client = new MakePhotos({ apiKey: 'mk_live_...' });

// Generate a photo
const result = await client.generate.create({
  imageUrl: 'https://example.com/product.jpg',
  type: 'product',
  style: 'studio',
});

console.log(result.resultUrl);
```

## API Key

Get your API key from the [developer dashboard](https://makephotos.ai/platform/developers). An active subscription is required — API calls consume credits from your subscription plan.

> **Security**: Keep your API key server-side only. Never expose it in client-side browser code.

## Usage

### Generate a Photo

Transform a product image into a professional studio shot.

```typescript
const result = await client.generate.create({
  imageUrl: 'https://example.com/product.jpg',
  type: 'product',
  style: 'studio',        // studio | amazon | luxury | lifestyle
  aspectRatio: '1:1',     // optional: 1:1 | 4:3 | 3:4 | 16:9 | 9:16
  resolution: '1K',       // optional: 1K | 2K | 4K
  prompt: 'custom prompt', // optional: override default style prompt
});

console.log(result.resultUrl);       // Cloudinary URL
console.log(result.creditsUsed);     // e.g. 1
console.log(result.creditsRemaining); // { monthly, topup, total }
```

### Remove Background

Remove the background from a Cloudinary image.

```typescript
const result = await client.removeBg.create({
  imageUrl: 'https://res.cloudinary.com/.../image.jpg',
});

console.log(result.resultUrl);
```

### Check Credits

```typescript
const credits = await client.credits.get();

console.log(credits.total);           // total available
console.log(credits.monthlyRemaining); // monthly pool
console.log(credits.topupRemaining);   // top-up pool
console.log(credits.tier);            // starter | pro | max | ultra
```

### Upload an Image

Upload a local file to use with the generate endpoint. Uses signed uploads to Cloudinary — no file size limit.

```typescript
import { readFileSync } from 'fs';

const uploaded = await client.upload.create({
  file: readFileSync('./photo.jpg'),
  filename: 'photo.jpg',
});

// Use the uploaded URL to generate
const result = await client.generate.create({
  imageUrl: uploaded.imageUrl,
  type: 'product',
  style: 'lifestyle',
});
```

## Error Handling

All API errors throw `MakePhotosError` with `code`, `message`, `status`, and optional `details`.

```typescript
import MakePhotos, { MakePhotosError, InsufficientCreditsError } from 'makephotos';

try {
  await client.generate.create({ ... });
} catch (err) {
  if (err instanceof InsufficientCreditsError) {
    console.log('Need more credits:', err.details);
  } else if (err instanceof MakePhotosError) {
    console.log(`API error [${err.code}]: ${err.message}`);
  }
}
```

### Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `missing_api_key` | 401 | No API key provided |
| `invalid_api_key` | 401 | Key is invalid or revoked |
| `no_active_subscription` | 403 | No active subscription |
| `insufficient_credits` | 402 | Not enough credits |
| `invalid_params` | 400 | Missing or invalid parameters |
| `generation_failed` | 502 | AI generation failed (credits refunded) |
| `internal_error` | 500 | Server error |

## Models

MakePhotos is powered by Google's image generation models:

- **Nano Banana** — Fastest, basic quality
- **Nano Banana 2** — Balanced speed and quality
- **Nano Banana Pro** — Best quality, slower

## Links

- [Website](https://makephotos.ai)
- [Developer Dashboard](https://makephotos.ai/platform/developers)
- [Get Started](https://makephotos.ai/signup)

## License

[MIT](https://opensource.org/licenses/MIT)
