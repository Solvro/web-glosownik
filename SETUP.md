# Setup projektu (`web-glosownik`)

Instrukcja lokalnego uruchomienia frontendu aplikacji **Głosownik** oraz połączenia go z lokalnym backendem (`backend-glosownik`).

## Wymagania

- **Node.js**
- **pnpm**
- Uruchomiony lokalnie backend `backend-glosownik` wraz z bazą danych [Instrukcję uruchomienia bazy MongoDB (Docker), Prismy i samego serwera NestJS znajdziesz w `README.md` repozytorium `backend-glosownik`](https://github.com/Solvro/backend-glosownik/blob/main/README.md)

## 1. Instalacja zależności

Po sklonowaniu repozytorium zainstaluj zależności:

```bash
pnpm install
```

## 2. Zmienne środowiskowe

Skopiuj plik `.env.example` do `.env.local`:

```bash
cp .env.example .env.local
```

Domyślna zawartość `.env.example`:

```env
VITE_API_URL="http://localhost:3000/"
```

> **Uwaga dotycząca integracji z Better Auth:**
> `VITE_API_URL` powinien wskazywać na sam origin backendu (bez ścieżki typu `/api/v1`). Klient autoryzacji w `src/lib/auth-client.ts` ma osobno ustawione `basePath: "/api/v1/auth"`.

## 3. Wymagana konfiguracja po stronie backendu (`backend-glosownik`)

Aby zapytania z lokalnego serwera Vite (`http://localhost:5173`) przechodziły zarówno przez CORS, jak i walidację `trustedOrigins` w Better Auth, w pliku `.env` backendu ustaw:

```env
BETTER_AUTH_URL=http://localhost:3000
CORS_ORIGIN=http://localhost:5173
```

## 4. Uruchamianie aplikacji

Tryb deweloperski (Vite, domyślnie pod `http://localhost:5173`):

```bash
pnpm dev
```
