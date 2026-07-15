exports.LoginPage = class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    
    // 1. DAFTAR ELEMEN (Locator)
    // Kita simpan semua 'alamat' tombol dan kolom input di sini
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  // 2. DAFTAR AKSI (Methods)
  // Apa saja yang bisa dilakukan robot di halaman ini?

  // Aksi untuk membuka halaman web
  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  // Aksi untuk melakukan login
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
};