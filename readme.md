# React Context

Context menyediakan cara untuk passing data lewat component tree tanpa harus passing props secara manual

[Dokumentasi Hooks Context](https://react.dev/reference/react/hooks#context-hooks)

## React Context vs Zustand
Zustand = State Management

Context = Bukan State Management, tapi bisa digunakan untuk state management sederhana

Perbedaan antara context dan zustand ada di cara mereka handle perubahan state
- Context : handle perubahan state per component, decentralized approach
- Zustand : handle perubahan state di satu tempat, centralized approach

Bedasarkan perbedaan tersebut, context lebih cocok digunakan untuk state yang tidak terlalu sering berubah, sedangkan zustand lebih cocok digunakan untuk state yang sering berubah.

## Use cases
### Context
- theme preferences (dark mode/light mode)
- preferred language
- current account (gonta ganti akun yang udah login)

[Dokumentasi penggunaan context](https://react.dev/learn/passing-data-deeply-with-context)

### Zustand
- Fetching data dari API
- Form state management
- State yang sering berubah (misal: counter, toggle, dll)
- State yang digunakan di banyak component (misal: data user yang digunakan di banyak component)
