# Deployment workflow

- Treat `staging` as the working and default branch.
- Commit completed website changes to `staging` and push them to `origin/staging`.
- Vercel automatically deploys `staging` to the staging preview.
- Never commit or push directly to `main`.
- Treat `main` as the production branch.
- Promote staging to production with a GitHub pull request from `staging` into
  `main`, then merge the pull request after reviewing the staging deployment.
- After production is updated, merge `main` back into `staging` if GitHub added
  a merge commit that is not already present there.
