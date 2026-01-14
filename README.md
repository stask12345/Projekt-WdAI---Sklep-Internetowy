# Projekt sklepu internetowego
Stanisław Karnas

To jest repozytorium projektu zaliczeniowego z przedmiotu **Aplikacje Internetowe**.
Jest to w pełni funkcjonalny sklep internetowy typu **Fullstack**, oparty na architekturze MERN (MongoDB, Express, React, Node.js).

Aplikacja pozwala na przeglądanie produktów, rejestrację użytkowników, składanie zamówień oraz zarządzanie sklepem z poziomu administratora.

---

## Wykorzystane Technologie

Wykorzystany stack technologiczny:

### Frontend (Warstwa wizualna)
* **React (Vite)** do pisania frontendu.
* **Material UI (MUI)** jako użyta biblioteka komponentów
* **Axios** Do łączenia się z API.
* **React Router** Do nawigacji między podstronami bez przeładowywania strony.
* **Context API** Do zarządzania stanem koszyka i zalogowanego użytkownika w całej aplikacji.

### Backend (Serwer i Baza)
* **Node.js + Express:** Logika serwera, endpointy API.
* **MongoDB Atlas:** Baza danych w chmurze.
* **Mongoose:** Obsługa bazy danych w kodzie JS.
* **JWT (JSON Web Token):** Logowanie i autoryzacja użytkowników.
* **Bcrypt:** Szyfrowanie haseł.

---

## Funkcjonalności

### Dla Użytkownika (Klienta)
1.  **Rejestracja i Logowanie:** Możliwość założenia konta i logowania się. Sesja nie wygasa po odświeżeniu strony.
2.  **Przeglądanie Produktów:**
    * Pobieranie produktów z zewnętrznego API (FakeStore) i bazy.
    * Wyszukiwarka produktów po nazwie.
    * Filtrowanie po kategoriach.
3.  **Inteligentny Koszyk:**
    * Działa dla gości (zapis w przeglądarce).
    * Separuje koszyki różnych użytkowników.
    * Zmienia licznik produktów w menu na żywo.
4.  **Zamówienia:** Składanie zamówienia, które zapisuje się trwale w bazie danych.
5.  **Historia:** Podgląd swoich poprzednich zamówień wraz ze szczegółami i statusem.
6.  **Opinie i Recenzje:**
    * Możliwość dodania gwiazdek i komentarza (tylko dla zalogowanych).
    * Zabezpieczenie: tylko jedna opinia na produkt od jednej osoby.
    * Możliwość usunięcia własnej opinii.

### Dla Administratora
1.  **Panel Admina:** Dostępny tylko dla konta admina.
2.  **Statystyki:** Podgląd łącznego przychodu sklepu i liczby zamówień.
3.  **Pełna kontrola:** Podgląd wszystkich zamówień wszystkich klientów.
4.  **Moderacja:** Możliwość usunięcia dowolnej opinii.

### Postman
W dołączonym do projektu pliku .json znajduję się kolekcja przygotowanych w Postmanie endpoitów.

Wykonał Stanisław Karnas
