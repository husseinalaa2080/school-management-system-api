# Deployment Instructions

## Option A: Render (Recommended)
1. Push code to GitHub public repository.
2. Create a new Render Web Service from repo.
3. Use `render.yaml` auto settings (file exists at project root).
4. Set secret env vars in Render dashboard:
   - `MONGO_URI`, `JWT_SECRET`, `SUPERADMIN_EMAIL`, `SUPERADMIN_PASSWORD`
5. Deploy and verify:
   - `GET /health`
   - Open `/docs`

## Option B: Docker
1. Build image: `docker build -t school-api .`
2. Run container:
   - `docker run -p 3000:3000 --env-file .env school-api`
3. Verify: `curl http://localhost:3000/health`

## Production Notes
- Use MongoDB Atlas or managed Mongo service.
- Rotate JWT secret regularly.
- Keep rate-limit enabled.
- Disable public docs if needed.
