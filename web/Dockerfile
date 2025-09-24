
FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

# Copy source code
COPY tsconfig.json tsconfig.node.json ./
COPY tsconfig.json vite.config.ts index.html ./
COPY src ./src
COPY public ./public
# If shared code is inside the build context:
# COPY shared ./shared

RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app

COPY --from=builder /app/package*.json ./
RUN npm ci 

# Copy build output
COPY --from=builder /app/dist ./dist

EXPOSE 5173

# Serve built app using vite preview
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "5173"]
