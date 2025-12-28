# Test Cases Dokumentasi - Register Feature

## Ringkasan
Dokumentasi lengkap untuk test cases fitur registrasi di AsprasiUMM-V2. Mencakup unit tests, component tests, dan integration tests untuk Register page, Auth service, dan Auth context.

---

## 1. Auth Service Tests (`src/services/Auth/index.test.ts`)

### Valid Cases

#### ✅ TC-Register-001: Register dengan data valid
- **Input**: Fullname: "John Doe", NIM: "12345678", Password: "password123"
- **Expected Output**: 
  - Token berhasil diterima
  - User profile lengkap (id, name, nim, email, role, avatar)
  - API dipanggil dengan POST ke `/api/register`
  - Request body contains: `{name: "John Doe", nim: "12345678", password: "password123"}`

#### ✅ TC-Register-002: Register dengan password minimal (6 karakter)
- **Input**: Fullname: "Jane Smith", NIM: "87654321", Password: "123456"
- **Expected Output**: Registrasi berhasil dengan password minimum length requirement terpenuhi

#### ✅ TC-Register-003: Register dengan password special characters
- **Input**: Fullname: "Alice Cooper", NIM: "11223344", Password: "P@ssw0rd!"
- **Expected Output**: Registrasi berhasil dan password tersimpan dengan aman

#### ✅ TC-Register-004: Register dengan nama panjang
- **Input**: Fullname: "Muhammad Zhafran Rizkyanto Abdurrahman", NIM: "55443322", Password: "validPass123"
- **Expected Output**: Registrasi berhasil, nama lengkap diterima server

---

### Invalid Cases

#### ❌ TC-Register-005: Register dengan fullname kosong
- **Input**: Fullname: "", NIM: "12345678", Password: "password123"
- **Expected Output**: Error message "Full name is required"
- **Behavior**: Request ditolak, tidak tersimpan di database

#### ❌ TC-Register-006: Register dengan NIM kosong
- **Input**: Fullname: "John Doe", NIM: "", Password: "password123"
- **Expected Output**: Error message "NIM is required"
- **Behavior**: Request ditolak

#### ❌ TC-Register-007: Register dengan password kurang dari 6 karakter
- **Input**: Fullname: "John Doe", NIM: "12345678", Password: "12345"
- **Expected Output**: Error message "Password must be at least 6 characters"
- **Behavior**: Request ditolak di validasi server

#### ❌ TC-Register-008: Register dengan password kosong
- **Input**: Fullname: "John Doe", NIM: "12345678", Password: ""
- **Expected Output**: Error message "Password is required"
- **Behavior**: Request ditolak

#### ❌ TC-Register-009: Register dengan NIM yang sudah terdaftar (duplicate)
- **Input**: Fullname: "John Doe", NIM: "12345678", Password: "password123"
- **Expected Output**: Error message "NIM already registered"
- **Behavior**: Akun tidak terbuat, user harus login atau recovery account

#### ❌ TC-Register-010: Register dengan NIM format non-numeric
- **Input**: Fullname: "John Doe", NIM: "ABCD1234", Password: "password123"
- **Expected Output**: Error message "NIM must be numeric"
- **Behavior**: Validasi format gagal

#### ❌ TC-Register-011: Register dengan NIM length tidak sesuai
- **Input**: Fullname: "John Doe", NIM: "123", Password: "password123"
- **Expected Output**: Error message "NIM must be 8 digits"
- **Behavior**: Validasi length gagal (expected 8 digit)

#### ❌ TC-Register-012: Register dengan fullname hanya spasi
- **Input**: Fullname: "   ", NIM: "12345678", Password: "password123"
- **Expected Output**: Error message "Full name cannot be only spaces"
- **Behavior**: Trim validation gagal

#### ❌ TC-Register-013: Server error saat registrasi
- **Input**: Fullname: "John Doe", NIM: "12345678", Password: "password123"
- **Expected Output**: Error message "Server error occurred"
- **Behavior**: HTTP 500 atau error handling di server

#### ❌ TC-Register-014: Network error
- **Input**: Fullname: "John Doe", NIM: "12345678", Password: "password123"
- **Expected Output**: Error message "Network error"
- **Behavior**: Fetch error, connection timeout, atau DNS failure

---

## 2. Register Component Tests (`src/pages/Auth/Register.test.tsx`)

### Valid Cases

#### ✅ TC-Register-Component-001: Form render dengan semua fields
- **Action**: Render Register component
- **Expected Output**: 
  - Input field "Full Name" visible
  - Input field "NIM" visible
  - Input field "Password (min 6 characters)" visible
  - Register button visible

#### ✅ TC-Register-Component-002: Registrasi berhasil dengan data valid
- **Action**: Input semua field, klik Register
- **Expected Output**: 
  - Form values tersimpan: fullname, nim, password
  - API called dengan data correct
  - Navigate ke home page (/)

#### ✅ TC-Register-Component-003: Accept password 6 karakter
- **Action**: Input password "123456" di password field
- **Expected Output**: Password field berisi "123456", tidak ada error

#### ✅ TC-Register-Component-004: Accept special characters di password
- **Action**: Input password "P@ssw0rd!#$"
- **Expected Output**: Password field berisi "P@ssw0rd!#$", semua special char diterima

#### ✅ TC-Register-Component-005: Accept long names
- **Action**: Input fullname panjang "Muhammad Zhafran Rizkyanto Abdurrahman"
- **Expected Output**: Form menerima input panjang

#### ✅ TC-Register-Component-006: Button text "Register" ditampilkan
- **Action**: Render component saat tidak loading
- **Expected Output**: Button menampilkan text "Register"

#### ✅ TC-Register-Component-007: Link ke Login page ada
- **Action**: Cari link "Sign in"
- **Expected Output**: Link exists dan href="/login"

---

### Invalid Cases

#### ❌ TC-Register-Component-008: Reject fullname kosong
- **Action**: Kosongkan fullname field
- **Expected Output**: Form state memiliki fullname: ""

#### ❌ TC-Register-Component-009: Reject NIM kosong
- **Action**: Kosongkan NIM field
- **Expected Output**: Form state memiliki nim: ""

#### ❌ TC-Register-Component-010: Reject password kosong
- **Action**: Kosongkan password field
- **Expected Output**: Form state memiliki password: ""

#### ❌ TC-Register-Component-011: Show loading state saat registering
- **Action**: Render component dengan loading: true
- **Expected Output**: 
  - Button disabled
  - Button text: "Loading..."

#### ❌ TC-Register-Component-012: Display error message saat registrasi gagal
- **Action**: Trigger registrasi dengan error response
- **Expected Output**: Error message ditampilkan, form masih visible untuk retry

#### ❌ TC-Register-Component-013: Allow retry setelah failed registration
- **Action**: Failed registration, lalu clear dan ubah input
- **Expected Output**: User bisa ubah field dan re-submit

#### ❌ TC-Register-Component-014: Client-side password validation hint
- **Action**: Lihat label password field
- **Expected Output**: Label menunjukkan "Password (min 6 characters)" sebagai guidance

#### ❌ TC-Register-Component-015: Form submission tanpa semua fields
- **Action**: Klik Register dengan beberapa field kosong
- **Expected Output**: Form masih visible, server validation akan handle

---

## 3. Auth Context Tests (`src/contexts/AuthContext.test.tsx`)

### Valid Cases

#### ✅ TC-Register-Context-001: Register berhasil dengan credentials valid
- **Input**: fullname: "John Doe", nim: "12345678", password: "password123"
- **Expected Output**:
  - `user` state berisi user profile
  - `token` state berisi auth token
  - `loading` = false
  - `error` = null

#### ✅ TC-Register-Context-002: Save token ke localStorage
- **Input**: Registrasi berhasil
- **Expected Output**: 
  - localStorage['auth_token'] = token value
  - Token persists untuk session berikutnya

#### ✅ TC-Register-Context-003: Loading state true saat registering
- **Input**: Registrasi sedang berlangsung
- **Expected Output**: `loading` = true selama request

#### ✅ TC-Register-Context-004: Clear error pada registrasi sukses
- **Input**: Sebelumnya ada error, kemudian registrasi sukses
- **Expected Output**: `error` = null setelah sukses

---

### Invalid Cases

#### ❌ TC-Register-Context-005: Handle empty fullname error
- **Input**: fullname: "", nim: "12345678", password: "password123"
- **Expected Output**: `error` = "Full name is required", `loading` = false

#### ❌ TC-Register-Context-006: Handle empty NIM error
- **Input**: fullname: "John Doe", nim: "", password: "password123"
- **Expected Output**: `error` = "NIM is required"

#### ❌ TC-Register-Context-007: Handle empty password error
- **Input**: fullname: "John Doe", nim: "12345678", password: ""
- **Expected Output**: `error` = "Password is required"

#### ❌ TC-Register-Context-008: Handle password too short error
- **Input**: fullname: "John Doe", nim: "12345678", password: "12345"
- **Expected Output**: `error` = "Password must be at least 6 characters"

#### ❌ TC-Register-Context-009: Handle duplicate NIM error
- **Input**: fullname: "John Doe", nim: "12345678", password: "password123" (NIM sudah ada)
- **Expected Output**: 
  - `error` = "NIM already registered"
  - `token` = null
  - User tidak di-login otomatis

#### ❌ TC-Register-Context-010: Handle invalid NIM format error
- **Input**: fullname: "John Doe", nim: "ABCD1234", password: "password123"
- **Expected Output**: `error` = "NIM must be numeric"

#### ❌ TC-Register-Context-011: Not save token on failed registration
- **Input**: Registrasi gagal
- **Expected Output**: localStorage['auth_token'] = null

#### ❌ TC-Register-Context-012: Keep previous state on failed registration
- **Input**: 
  1. Registrasi #1 sukses dengan user A
  2. Registrasi #2 gagal dengan user B
- **Expected Output**: 
  - User masih user A (tidak berubah)
  - Error message dari registrasi #2

#### ❌ TC-Register-Context-013: Generic error message untuk unknown error
- **Input**: Unexpected error tanpa message
- **Expected Output**: `error` = "Register failed"

#### ❌ TC-Register-Context-014: Handle server error responses
- **Input**: Server error 500
- **Expected Output**: `error` = "Server error occurred"

#### ❌ TC-Register-Context-015: Handle network errors
- **Input**: Network timeout/connection error
- **Expected Output**: `error` = "Network error"

---

### Edge Cases

#### ⚠️ TC-Register-Context-016: Register setelah logout
- **Input**: 
  1. Register user A (sukses)
  2. Logout
  3. Register user B (sukses)
- **Expected Output**: 
  - User berubah menjadi user B
  - Token baru tersimpan
  - localStorage updated

#### ⚠️ TC-Register-Context-017: Clear loading state on error
- **Input**: Registrasi gagal
- **Expected Output**: `loading` = false setelah error

#### ⚠️ TC-Register-Context-018: Reset error on new registration attempt
- **Input**: 
  1. Registrasi #1 gagal (error A)
  2. Registrasi #2 attempt (mulai)
- **Expected Output**: 
  - `error` = null setelah registrasi #2 mulai
  - `loading` = true

---

## 4. Running Tests

### Install Dependencies
```bash
npm install --save-dev vitest @testing-library/react @testing-library/dom @testing-library/user-event jsdom
```

### Run All Tests
```bash
npm run test
```

### Run Specific Test File
```bash
npm run test -- src/services/Auth/index.test.ts
npm run test -- src/pages/Auth/Register.test.tsx
npm run test -- src/contexts/AuthContext.test.tsx
```

### Run Tests with Coverage
```bash
npm run test:coverage
```

### Watch Mode
```bash
npm run test:watch
```

---

## 5. Test Coverage Target

- **Auth Service**: 95%+ coverage
  - register() function: All valid & invalid paths
  - API integration: Success & error responses
  
- **Register Component**: 90%+ coverage
  - Form rendering & input handling
  - Form submission logic
  - Loading & error states
  
- **Auth Context**: 95%+ coverage
  - register() method: All scenarios
  - State updates: user, token, loading, error
  - localStorage management

---

## 6. Test Execution Order

Recommended test execution order untuk troubleshooting:
1. **Service Tests** (Auth/index.test.ts) - Foundation layer
2. **Context Tests** (AuthContext.test.tsx) - Business logic layer
3. **Component Tests** (Register.test.tsx) - UI layer

---

## Notes

- Semua tests menggunakan mocks untuk HTTP requests
- localStorage di-reset sebelum setiap test
- Async operations di-handle dengan `act()` dari React Testing Library
- Error handling di-test dengan try-catch blocks untuk async operations

