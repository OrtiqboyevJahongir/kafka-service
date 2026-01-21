# Node.js 18 versiyasi 
FROM node:18-alpine

# Ishlash papkasi
WORKDIR /app

# Paket fayllarni nusxalash va deps o‘rnatish
COPY package*.json ./
RUN npm install --production

# Barcha fayllarni nusxalash
COPY . .

# Port ochish
EXPOSE 3000

# Servis ishga tushishi
CMD ["node", "index.js"]