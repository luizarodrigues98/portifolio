/** @type {import('next').NextConfig} */
const nextConfig = {
    output: "export",
    // Se o repo não for username.github.io, coloque o nome do repo aqui:
    // basePath: "/nome-do-repo",
    images: {
        unoptimized: true, // GitHub Pages não suporta next/image com otimização
    },
};

module.exports = nextConfig;