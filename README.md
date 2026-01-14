# Projekt sklepu internetowego
Stanisław Karnas

Cześć! To jest repozytorium naszego projektu zaliczeniowego z przedmiotu **Aplikacje Internetowe**.
Stworzyliśmy w pełni funkcjonalny sklep internetowy typu **Fullstack**, oparty na architekturze MERN (MongoDB, Express, React, Node.js).

Aplikacja pozwala na przeglądanie produktów, rejestrację użytkowników, składanie zamówień oraz zarządzanie sklepem z poziomu administratora.

---

## 💻 Wykorzystane Technologie

Postawiliśmy na nowoczesny i sprawdzony stack technologiczny:

### Frontend (Warstwa wizualna)
* **React (Vite):** Szybka i lekka biblioteka do budowy interfejsu.
* **Material UI (MUI):** Gotowa biblioteka komponentów – dzięki niej sklep wygląda estetycznie i responsywnie (RWD).
* **Axios:** Do łączenia się z naszym serwerem (API).
* **React Router:** Do nawigacji między podstronami bez przeładowywania strony.
* **Context API:** Do zarządzania stanem koszyka i zalogowanego użytkownika w całej aplikacji.

### Backend (Serwer i Baza)
* **Node.js + Express:** Logika serwera, endpointy API.
* **MongoDB Atlas:** Baza danych w chmurze (przechowujemy tu użytkowników, zamówienia i opinie).
* **Mongoose:** Wygodna obsługa bazy danych w kodzie JS.
* **JWT (JSON Web Token):** Bezpieczne logowanie i autoryzacja użytkowników.
* **Bcrypt:** Szyfrowanie haseł (nie trzymamy ich jawnym tekstem!).

---

## ⭐ Funkcjonalności (Co działa?)

Projekt realizuje wymagania na ocenę z sekcji **1.3.1** oraz **1.4**. Podzieliliśmy uprawnienia na dwie role.

### 👤 Dla Użytkownika (Klienta)
1.  **Rejestracja i Logowanie:** Możesz założyć konto i bezpiecznie się zalogować. Sesja nie wygasa po odświeżeniu strony.
2.  **Przeglądanie Produktów:**
    * Pobieranie produktów z zewnętrznego API (FakeStore) i bazy.
    * Wyszukiwarka produktów po nazwie.
    * Filtrowanie po kategoriach (np. Elektronika, Biżuteria).
3.  **Inteligentny Koszyk:**
    * Działa dla gości (zapis w przeglądarce).
    * Separuje koszyki różnych użytkowników (Jan nie widzi koszyka Anny na tym samym komputerze).
    * Zmienia licznik produktów w menu na żywo.
4.  **Zamówienia:** Składanie zamówienia, które zapisuje się trwale w bazie danych.
5.  **Historia:** Podgląd swoich poprzednich zamówień wraz ze szczegółami i statusem.
6.  **Opinie i Recenzje:**
    * Możliwość dodania gwiazdek i komentarza (tylko dla zalogowanych).
    * Zabezpieczenie: tylko jedna opinia na produkt od jednej osoby.
    * Możliwość usunięcia własnej opinii.

### 🛡️ Dla Administratora
1.  **Panel Admina:** Dostępny pod specjalnym adresem (widoczny przycisk w menu tylko dla admina).
2.  **Statystyki:** Podgląd łącznego przychodu sklepu i liczby zamówień.
3.  **Pełna kontrola:** Podgląd wszystkich zamówień wszystkich klientów.
4.  **Moderacja:** Możliwość usunięcia dowolnej opinii (nawet cudzej), jeśli jest niestosowna.

---

## 🚀 Jak uruchomić projekt? (Instrukcja krok po kroku)

Projekt składa się z dwóch folderów: `client` (frontend) i `server` (backend). Musisz uruchomić oba.

### Krok 0: Wymagania
Musisz mieć zainstalowane **Node.js** oraz **Git**.

### Krok 1: Pobierz projekt
```bash
git clone <LINK_DO_TWOJEGO_REPOZYTORIUM>
cd projekt-sklep