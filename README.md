# Gautam Negi — Portfolio

Static React + Vite + Tailwind CSS portfolio built from resume data (`src/data/resume.js`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Outputs a static bundle to `dist/`.

## Deploying to AWS

### Option 1: AWS Amplify Hosting (Fastest)
1. Push this repository to GitHub.
2. Open **AWS Amplify** → **Create new app** → Connect your repo.
3. Amplify automatically detects `amplify.yml` and deploys `dist/`.

### Option 2: Amazon S3 + CloudFront (OAC)
1. Run `npm run build` to generate `dist/`.
2. Upload `dist/` to a private S3 bucket:
   ```bash
   aws s3 sync dist/ s3://your-portfolio-bucket --delete
   ```
3. Create a **CloudFront** distribution with **Origin Access Control (OAC)** pointing to the S3 bucket, set `Default root object` to `index.html`, and attach an **ACM** SSL certificate (`us-east-1`) + **Route 53** Alias record if using a custom domain.
4. Invalidate CloudFront cache after updates:
   ```bash
   aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
   ```

## Updating Links
Update `linkedinUrl` and `githubUrl` in `src/data/resume.js` with your exact profile URLs.
