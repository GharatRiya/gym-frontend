# Devinvension Angular Project - AI Coding Instructions

## Project Overview
This is an Angular 20+ starter kit application for Devinvension, featuring a business/consulting website with authentication, internationalization, and a comprehensive permission system. The project uses a **modern modular SASS architecture**, Angular Material, and advanced component patterns with responsive design, theme switching, RTL/LTR support, and comprehensive animation system.

### Key Features
- **Modern SASS Design System**: Complete modular architecture with theme switching, responsive utilities, and international support
- **Component Architecture**: Base classes for consistent patterns and automatic API handling
- **Responsive First**: Auto-scaling spacing and mobile-first responsive design
- **International Ready**: Full RTL/LTR support with direction-aware mixins
- **Theme System**: Automatic light/dark mode with semantic color system
- **Animation System**: Comprehensive animation library with performance optimization
- **Advanced Forms**: Dynamic form builder with validation and conditional logic
- **Real-time Features**: WebSocket integration and live notifications

## Quick Start & Project Setup

### Prerequisites
- Node.js 18+ 
- Angular CLI 20+
- Git

### Initial Setup
```bash
# Clone and setup
git clone <repository-url>
cd starter-kit
npm install

# Development server
npm start                    # Runs on http://localhost:4200

# Build for production
npm run build

# Run tests
npm test

# Linting
npm run lint
```

### Environment Configuration
Update these files with your API endpoints:
- `src/environments/environment.ts` (Production)
- `src/environments/environment.development.ts` (Development)

```typescript
export const environment = {
    production: false,
    baseUrl: 'http://127.0.0.1:8080/api/',
    loggerUrl: 'http://127.0.0.1:8080/logger',
    encryptionKey: 'your-encryption-key-here',
};
```

## Modern SASS Design System - CRITICAL FOR ALL DEVELOPMENT

### 🎨 SASS Architecture Overview
The project uses a **modular SASS architecture** with automatic theme switching, responsive design, and international support. **ALL component styling must follow this system.**

#### File Structure & Usage
```
src/styles/
├── _all.sass                  # ⭐ MASTER IMPORT (use this!)
├── _variables.sass            # Design tokens & CSS custom properties
├── _theme.sass               # Color system & theme switching  
├── _direction.sass           # RTL/LTR internationalization
├── _responsive.sass          # Breakpoints & responsive utilities
├── layout.sass               # Layout system & containers
└── styles.sass               # Main entry with 3000+ utility classes
```

#### Component SASS Pattern (MANDATORY)
```sass
// ALWAYS use this single import in ALL component files
@use '../../../styles/_all' as *

.my-component
  // Use theme colors (auto light/dark switching)
  background-color: $surface-primary
  color: $text-primary
  border: 1px solid $border-primary
  
  // Use responsive spacing (auto-scales: mobile → desktop)
  @include padding-md    // 12px → 32px
  @include margin-lg     // 16px → 48px
  
  // Add direction support (RTL/LTR)
  @include text-align-start
  
  // Responsive behavior
  @include mobile-only
    @include padding-sm
    
  @include desktop-up
    @include padding-xl
    max-width: 1200px
```

### Key SASS System Benefits
- **Auto-scaling spacing**: Spacing automatically adapts to screen size
- **Theme switching**: All colors work with light/dark/high-contrast themes  
- **RTL/LTR support**: Components work in all languages
- **3000+ utilities**: Comprehensive atomic CSS system
- **Performance optimized**: CSS custom properties for efficient theming

## Architecture Patterns

### Module Structure
- **Feature-based organization**: Each major area (auth, core, shared, website, layout) has its own module
- **Barrel exports**: All modules use `index.ts` files for clean imports (e.g., `from './auth/services'`)
- **Layered architecture**: Core → Shared → Features → Layout → Website components
- **SASS Integration**: Every component uses the unified `@use '../_all' as *` import

### Authentication & Authorization
- **Permission-based access**: Uses granular permissions defined in `src/app/auth/enums/permission.enum.ts`
- **Authorization directive**: `appAuthorize` directive controls UI element visibility based on permissions/user types
- **Interceptor chain**: `AuthInterceptor` adds Bearer tokens, `ErrorInterceptor` standardizes error handling
- **Token management**: Centralized in `TokenService` with storage abstraction

Example authorization usage from README:
```html
<!-- Permission-based -->
<button *ngIf="'EDIT_USER' | appAuthorize">Edit</button>
<!-- Multiple permissions (OR logic) -->
<button [appAuthorize]="['VIEW_USER', 'DELETE_USER']">Action</button>
<!-- Role-based -->
<button [appAuthorize]="[]" userType="ADMIN">Admin Only</button>
```

### Storage System
- **Storage abstraction**: `StorageService` with pluggable storage providers (localStorage, sessionStorage, etc.)
- **Publisher pattern**: `StoragePublisher` interface allows different storage implementations
- **Type-safe operations**: Generic methods for typed storage operations

### Base Classes Architecture
All components and services extend from base classes in `src/app/shared/base/`:

- **ApplicationComponent**: Base class for all components with built-in services and utilities
  - **Injected Services**: `HttpService`, `AlertService`, `DialogService`, `TranslateService`, `Router`, `DestroyRef`
  - **Core Features**: 
    - API request handling with standardized success/error flows via `request()` method
    - Navigation helpers: `navigateTo()`, `navigateWithParams()`, `refreshPage()`
    - Translation utilities: `translateKey()`
    - Dialog management: `openDialog()`
    - Automatic cleanup with `takeUntilDestroyed()`
  - **Page State Management**: Built-in `PageState` with status (`loading`, `loaded`, `error`, `empty`)
    - `setPageState(status, partial)` - Update page state
    - `retry()` - Retry failed operations
    - Shimmer loading with configurable delay
  
- **ApplicationPage**: Extends `ApplicationComponent` for page-level components
  - **Additional Features**: 
    - Form validation with backend error mapping via `setValidation()`
    - Route parameter access: `queryParams`, `pathParams`, `getQueryParam()`, `getPathParam()`
    - Unsaved changes detection with `hasUnsavedChanges()` and `@HostListener('window:beforeunload')`
    - Enhanced `request()` method with form integration and automatic error binding
  - **Usage**: `extends ApplicationPage` for all page components
  - **State Awareness**: Implements `StateAwareComponent` for navigation guards

- **ApplicationDialog**: Extends `ApplicationComponent` for dialog components  
  - **Features**: 
    - Dialog lifecycle management with automatic cleanup
    - Form validation and state awareness
    - Dialog result handling with `dialogAction` EventEmitter
    - Built-in close/cancel behavior
  - **Usage**: `extends ApplicationDialog` for modal/dialog components

- **ApplicationService**: Base class for all services
  - **Provides**: Injected `HttpService` for standardized API communication
  - **Usage**: `extends ApplicationService` for business logic services
  - **Benefits**: Consistent HTTP handling and error management

- **ApplicationModel**: Base model class with common properties
  - **Properties**: `id?`, `selected?`, `editMode?`, and dynamic `[key: string]: any`
  - **Usage**: `extends ApplicationModel` for all data models
  - **Benefits**: Consistent model structure across the application

### Advanced Request Handling Pattern
The `request()` method in base classes provides powerful API handling:

```typescript
// Basic usage in ApplicationComponent/ApplicationPage
this.request(this.userService.getUsers(), {
    showToast: true,                    // Show success toast
    showErrorToast: true,               // Show error toast  
    redirectPath: '/users',             // Redirect on success
    onSuccess: (data) => {              // Success callback
        this.users = data;
    },
    onError: (error) => {               // Error callback
        console.error(error);
    },
    formGroup: this.userForm,           // Auto-bind form errors (ApplicationPage only)
    resetFormOnSuccess: true            // Reset form on success
});
```

### Complete Base Component Methods Reference

#### ApplicationComponent Methods
**Lifecycle & Initialization**:
- `onViewInit()` - Override for component initialization logic
- `afterViewInit()` - Override for post-view initialization
- `retry()` - Retry failed operations (calls `init()` again)

**Page State Management**:
- `setPageState(status, partial?)` - Update page state with optional partial data
  ```typescript
  this.setPageState('loading');
  this.setPageState('error', { errorMessage: 'Failed to load data' });
  ```

**API Request Handling**:
- `request<T>(apiCall$, options?)` - Centralized API calling with built-in error handling
  ```typescript
  // Available options:
  {
    showToast?: boolean;              // Show success toast
    showErrorToast?: boolean;         // Show error toast  
    redirectPath?: string;            // Redirect on success
    queryParams?: Params;             // Query params for redirect
    onSuccess?: (data) => void;       // Success callback
    onError?: (error) => void;        // Error callback
    returnFullResponse?: boolean;     // Return full response vs data only
    resetFormOnSuccess?: boolean;     // Reset form on success
  }
  ```

**Navigation Helpers**:
- `navigateTo(path, queryParams?)` - Navigate to route with optional query params
- `navigateWithParams(path, params)` - Navigate with path parameters
- `refreshPage()` - Reload current page

**Dialog Management**:
- `openDialog<T>(config, onClose?)` - Open modal dialog with callback
  ```typescript
  this.openDialog({
    component: UserFormDialog,
    data: { user: this.selectedUser },
    width: '600px'
  }, (result) => {
    if (result) {
      this.refreshUsers();
    }
  });
  ```

**Translation**:
- `translateKey(key, params?)` - Translate key with optional parameters
  ```typescript
  this.translateKey('COMMON.SAVE_SUCCESS', { item: 'User' })
  ```

#### ApplicationPage Additional Methods
**Route Parameter Access**:
- `get queryParams` - Get current query parameters
- `get pathParams` - Get current path parameters  
- `getQueryParam(key)` - Get specific query parameter
- `getPathParam(key)` - Get specific path parameter

**Form Integration**:
- `setValidation(formGroup, errors?)` - Map backend errors to form controls
- Enhanced `request()` method with automatic form error binding:
  ```typescript
  this.request(this.userService.createUser(userData), {
    formGroup: this.userForm,        // Auto-bind backend errors
    resetFormOnSuccess: true,        // Reset form on success
    showToast: true
  });
  ```

**State Management**:
- `hasUnsavedChanges()` - Check if form has unsaved changes
- `@HostListener('window:beforeunload')` - Prevent navigation with unsaved changes

#### ApplicationDialog Methods
**Dialog Lifecycle**:
- `closeDialog(event, data)` - Close dialog with result data
- `@Output() dialogAction` - EventEmitter for dialog actions

**All ApplicationComponent methods** plus:
- Form validation with `setValidation()`
- Enhanced `request()` with form integration
- Unsaved changes detection

#### ApplicationService Methods
**HTTP Operations**:
- `constructor(protected http: HttpService)` - Injected HTTP service
- Access to all `HttpService` methods for API communication

**Usage Pattern**:
```typescript
export class UserService extends ApplicationService {
  getUsers(): Observable<ApiSuccessResponse<User[]>> {
    return this.http.get<ApiSuccessResponse<User[]>>(Endpoints.USERS);
  }
  
  createUser(user: User): Observable<ApiSuccessResponse<User>> {
    return this.http.post<ApiSuccessResponse<User>>(Endpoints.USERS, user);
  }
}
```

### API Endpoints Management
Centralized endpoint configuration in `src/app/core/enums/endpoint.enum.ts`:

```typescript
export enum Endpoints {
    // Authentication APIs
    LOGIN = 'auth/login',
    REFRESH_TOKEN = 'auth/refresh',
    LOGOUT = 'auth/logout',
    REGISTRATION = 'auth/registration',
    VERIFY_EMAIL = 'auth/verify-email',
    FORGOT_PASSWORD = 'auth/forgot-password',
    RESET_PASSWORD = 'auth/reset-password',
    
    // Dashboard APIs
    STARTER_PAGE = 'starter-pages',
    
    // File Management
    FILE_UPLOAD = 'files/upload',
}
```

**Usage Pattern**: All API endpoints are centrally managed and used via `HttpService`:
```typescript
// In service methods
this.http.post<ApiSuccessResponse<User>>(Endpoints.LOGIN, credentials)
```

## Comprehensive Services Architecture

### Core Shared Services (`src/app/shared/services/`)

#### **HttpService** - Centralized HTTP Client
```typescript
export class HttpService extends ApplicationService {
  // Standardized HTTP methods with automatic error handling
  get<T>(url: string, options?: HttpOptions): Observable<T>
  post<T>(url: string, body: any, options?: HttpOptions): Observable<T>
  put<T>(url: string, body: any, options?: HttpOptions): Observable<T>
  delete<T>(url: string, options?: HttpOptions): Observable<T>
  
  // File upload with progress tracking
  uploadFile<T>(url: string, file: File): Observable<HttpProgressEvent<T>>
  
  // Request/Response interceptor integration
  // Automatic Bearer token injection via AuthInterceptor
  // Standardized error handling via ErrorInterceptor
}
```

#### **AlertService** - Toast Notifications & Alerts
```typescript
export class AlertService {
  // SweetAlert2 integration for rich notifications
  success(message: string, title?: string): Promise<SweetAlertResult>
  error(message: string, title?: string): Promise<SweetAlertResult>
  warning(message: string, title?: string): Promise<SweetAlertResult>
  info(message: string, title?: string): Promise<SweetAlertResult>
  
  // Confirmation dialogs
  confirm(message: string, title?: string): Promise<boolean>
  
  // Toast notifications (auto-dismiss)
  toast(message: string, type: 'success' | 'error' | 'warning' | 'info'): void
  
  // Custom HTML content support
  customAlert(config: SweetAlertOptions): Promise<SweetAlertResult>
}
```

#### **DialogService** - Modal Dialog Management
```typescript
export class DialogService {
  // Angular Material Dialog integration
  open<T, R>(component: ComponentType<T>, config?: MatDialogConfig): MatDialogRef<T, R>
  
  // Predefined dialog types
  openConfirmDialog(title: string, message: string): Promise<boolean>
  openInfoDialog(title: string, content: string): void
  openFormDialog<T>(component: ComponentType<T>, data?: any): Promise<T | undefined>
  
  // Dialog state management
  closeAll(): void
  getOpenDialogs(): MatDialogRef<any>[]
}
```

#### **ThemeService** - Dynamic Theme Management
```typescript
export class ThemeService {
  // Theme switching with CSS custom properties
  setTheme(theme: 'light' | 'dark' | 'high-contrast'): void
  getCurrentTheme(): string
  toggleTheme(): void
  
  // System theme detection
  detectSystemTheme(): 'light' | 'dark'
  watchSystemTheme(): Observable<'light' | 'dark'>
  
  // Theme persistence
  saveThemePreference(theme: string): void
  getThemePreference(): string | null
}
```

#### **DirectionService** - RTL/LTR Direction Handling
```typescript
export class DirectionService {
  // Language direction management
  setDirection(direction: 'ltr' | 'rtl'): void
  getCurrentDirection(): 'ltr' | 'rtl'
  toggleDirection(): void
  
  // Auto-detection from language
  detectDirectionFromLanguage(language: string): 'ltr' | 'rtl'
  
  // CSS class management
  updateBodyClasses(): void
  getDirectionClass(): string
}
```

#### **ResponsiveService** - Responsive Design Utilities
```typescript
export class ResponsiveService {
  // Breakpoint detection
  isMobile(): Observable<boolean>
  isTablet(): Observable<boolean>
  isDesktop(): Observable<boolean>
  
  // Current breakpoint tracking
  getCurrentBreakpoint(): string
  watchBreakpointChanges(): Observable<string>
  
  // Responsive utilities
  getScreenSize(): { width: number; height: number }
  isPortrait(): boolean
  isLandscape(): boolean
}
```

#### **ErrorService** - Centralized Error Handling
```typescript
export class ErrorService {
  // Error logging and processing
  logError(error: any, context?: string): void
  handleHttpError(error: HttpErrorResponse): void
  
  // User-friendly error messages
  getErrorMessage(error: any): string
  showErrorToUser(error: any): void
  
  // Error reporting
  reportError(error: any, userInfo?: any): void
  
  // Retry mechanisms
  retryOperation<T>(operation: () => Observable<T>, maxRetries: number): Observable<T>
}
```

### Authentication Services (`src/app/auth/services/`)

#### **AuthService** - Authentication Management
```typescript
export class AuthService extends ApplicationService {
  // Authentication operations
  login(credentials: LoginRequest): Observable<AuthResponse>
  logout(): Observable<void>
  register(userData: RegisterRequest): Observable<AuthResponse>
  
  // Password management
  forgotPassword(email: string): Observable<void>
  resetPassword(token: string, newPassword: string): Observable<void>
  
  // Email verification
  verifyEmail(token: string): Observable<void>
  resendVerificationEmail(): Observable<void>
  
  // Authentication state
  isAuthenticated(): boolean
  getCurrentUser(): Observable<User | null>
  hasPermission(permission: Permission): boolean
  hasAnyPermission(permissions: Permission[]): boolean
}
```

#### **SessionService** - Session Management
```typescript
export class SessionService {
  // Session lifecycle
  createSession(authResponse: AuthResponse): void
  updateSession(user: User): void
  clearSession(): void
  
  // Session state
  isSessionActive(): boolean
  getSessionInfo(): SessionInfo | null
  
  // Session monitoring
  watchSessionExpiry(): Observable<boolean>
  extendSession(): Observable<boolean>
  
  // Multi-tab session sync
  syncSessionAcrossTabs(): void
}
```

#### **TokenService** - JWT Token Management
```typescript
export class TokenService {
  // Token operations
  setAccessToken(token: string): void
  getAccessToken(): string | null
  setRefreshToken(token: string): void
  getRefreshToken(): string | null
  
  // Token validation
  isTokenValid(token?: string): boolean
  isTokenExpired(token?: string): boolean
  getTokenExpiration(token?: string): Date | null
  
  // Token refresh
  refreshAccessToken(): Observable<string>
  
  // Token cleanup
  clearTokens(): void
}
```

### Storage Services (`src/app/storage/`)

#### **StorageService** - Abstracted Storage
```typescript
export class StorageService {
  // Generic storage operations
  setItem<T>(key: string, value: T): void
  getItem<T>(key: string): T | null
  removeItem(key: string): void
  clear(): void
  
  // Storage type selection
  useLocalStorage(): void
  useSessionStorage(): void
  useMemoryStorage(): void
  
  // Encrypted storage
  setSecureItem<T>(key: string, value: T): void
  getSecureItem<T>(key: string): T | null
  
  // Storage events
  onStorageChange(): Observable<StorageEvent>
}
```

## Comprehensive Utilities Library (`src/app/shared/utils/`)

### **Array Utilities** (`array.util.ts`)
```typescript
export class ArrayUtil {
  // Array operations
  static arrayIntersection<T>(arr1: T[], arr2: T[]): T[]
  static hasAllElements<T>(array: T[], elements: T[]): boolean
  static groupBy<T>(array: T[], key: keyof T): Record<string, T[]>
  
  // Array manipulation
  static unique<T>(array: T[]): T[]
  static flatten<T>(array: T[][]): T[]
  static chunk<T>(array: T[], size: number): T[][]
  
  // Array searching
  static findByProperty<T>(array: T[], property: keyof T, value: any): T | undefined
  static filterByProperties<T>(array: T[], filters: Partial<T>): T[]
  
  // Array sorting
  static sortByProperty<T>(array: T[], property: keyof T, ascending?: boolean): T[]
  static multiSort<T>(array: T[], sortBy: Array<{key: keyof T, ascending?: boolean}>): T[]
}
```

### **String Utilities** (`string.util.ts`)
```typescript
export class StringUtil {
  // String formatting
  static toTitleCase(str: string): string
  static toCamelCase(str: string): string
  static toKebabCase(str: string): string
  static toSnakeCase(str: string): string
  
  // String validation
  static isEmail(str: string): boolean
  static isUrl(str: string): boolean
  static isPhoneNumber(str: string): boolean
  
  // String manipulation
  static truncate(str: string, length: number, suffix?: string): string
  static slug(str: string): string
  static removeAccents(str: string): string
  
  // String utilities
  static generateRandomString(length: number): string
  static extractInitials(name: string): string
  static pluralize(word: string, count: number): string
}
```

### **Form Utilities** (`form.util.ts`)
```typescript
export class FormUtil {
  // Form validation
  static markAllFieldsAsTouched(formGroup: FormGroup): void
  static getFormErrors(formGroup: FormGroup): any
  static hasFormErrors(formGroup: FormGroup): boolean
  
  // Form manipulation
  static patchFormWithModel<T>(formGroup: FormGroup, model: T): void
  static getFormValue<T>(formGroup: FormGroup): T
  static resetFormWithModel<T>(formGroup: FormGroup, model: T): void
  
  // Dynamic forms
  static addFormControl(formGroup: FormGroup, name: string, control: FormControl): void
  static removeFormControl(formGroup: FormGroup, name: string): void
  static createFormFromModel<T>(model: T, validators?: any): FormGroup
  
  // Form state
  static isFormDirty(formGroup: FormGroup): boolean
  static getChangedFields(formGroup: FormGroup): string[]
}
```

### **DateTime Utilities** (`datetime.util.ts`)
```typescript
export class DateTimeUtil {
  // Date formatting
  static formatDate(date: Date, format: string): string
  static formatDateTime(date: Date, format: string): string
  static formatRelativeTime(date: Date): string
  
  // Date manipulation
  static addDays(date: Date, days: number): Date
  static addMonths(date: Date, months: number): Date
  static addYears(date: Date, years: number): Date
  
  // Date comparison
  static isToday(date: Date): boolean
  static isThisWeek(date: Date): boolean
  static isThisMonth(date: Date): boolean
  
  // Date calculations
  static getDaysBetween(startDate: Date, endDate: Date): number
  static getWeeksBetween(startDate: Date, endDate: Date): number
  static getBusinessDays(startDate: Date, endDate: Date): number
  
  // Date validation
  static isValidDate(date: any): boolean
  static isWeekend(date: Date): boolean
  static isBusinessDay(date: Date): boolean
}
```

### **Encryption Utilities** (`encrypted.util.ts`)
```typescript
export class EncryptionUtil {
  // Crypto-js integration
  static encrypt(data: string, key?: string): string
  static decrypt(encryptedData: string, key?: string): string
  
  // Object encryption
  static encryptObject<T>(obj: T, key?: string): string
  static decryptObject<T>(encryptedData: string, key?: string): T
  
  // Hashing
  static hash(data: string): string
  static hashPassword(password: string, salt?: string): string
  static verifyPassword(password: string, hash: string): boolean
  
  // Secure random generation
  static generateSecureKey(length?: number): string
  static generateSalt(): string
}
```

### **Function Utilities** (`function.util.ts`)
```typescript
export class FunctionUtil {
  // Function decorators
  static debounce<T extends (...args: any[]) => any>(func: T, delay: number): T
  static throttle<T extends (...args: any[]) => any>(func: T, delay: number): T
  static memoize<T extends (...args: any[]) => any>(func: T): T
  
  // Async utilities
  static delay(ms: number): Promise<void>
  static timeout<T>(promise: Promise<T>, ms: number): Promise<T>
  static retry<T>(fn: () => Promise<T>, retries: number): Promise<T>
  
  // Function composition
  static compose<T>(...functions: Array<(arg: T) => T>): (arg: T) => T
  static pipe<T>(...functions: Array<(arg: T) => T>): (arg: T) => T
}
```

## Modern Component Development Patterns

### Component Creation Workflow (MANDATORY STEPS)

#### Step 1: Set Up Component File with SASS Import
```typescript
// src/app/my-feature/my-component.component.ts
@Component({
  selector: 'app-my-component',
  templateUrl: './my-component.component.html',
  styleUrl: './my-component.component.sass',  // Use .sass extension
  standalone: true,
  imports: [CommonModule, MaterialModule]
})
export class MyComponentComponent extends ApplicationPage {
  // Component logic here
}
```

```sass
// src/app/my-feature/my-component.component.sass
@use '../../../styles/_all' as *

.my-component
  // Component styles using design system
```

#### Step 2: Apply Theme Foundation
```sass
.my-component
  // Surfaces & backgrounds (auto light/dark switching)
  background: $surface-primary          // white → dark gray
  border: 1px solid $border-primary     // light gray → dark border
  border-radius: $border-radius-md      // 12px consistent
  box-shadow: $shadow-sm                // Theme-aware shadows
  
  // Typography (responsive)
  font-family: $font-family-primary     // Roboto system fonts
  font-size: $font-size-base            // clamp(1rem, 1.3vw, 1.125rem)
  font-weight: $font-weight-normal      // 400
  line-height: $line-height-normal      // 1.5
  color: $text-primary                  // dark → light automatically
  
  // Transitions
  transition: $transition-normal        // 300ms ease
```

#### Step 3: Add Responsive Spacing (Auto-scaling)
```sass
.my-component
  // These automatically scale with screen size
  @include padding-md                   // Mobile: 12px → Desktop: 32px
  @include margin-lg                    // Mobile: 16px → Desktop: 48px
  @include gap-sm                       // Mobile: 8px → Desktop: 16px
  
  // Manual responsive overrides when needed
  @include mobile-only
    @include padding-sm                 // Force smaller on mobile
    font-size: $font-size-sm
    
  @include tablet-up
    display: flex
    align-items: center
    
  @include desktop-up
    @include padding-xl                 // Force larger on desktop
    max-width: 1200px
```

#### Step 4: Add Direction Support (RTL/LTR)
```sass
.my-component
  // Text alignment that respects RTL/LTR
  @include text-align-start             // left in LTR, right in RTL
  
  // Spacing that respects direction
  @include margin-start($spacing-md)    // margin-left/right based on direction
  @include padding-end($spacing-sm)     // padding-right/left based on direction
  
  // Icons that need flipping in RTL
  .icon
    @include margin-end($spacing-sm)
    @include flip-rtl                   // Flip directional icons in RTL
```

#### Step 5: Add Interactive States
```sass
.my-component
  // Hover effects
  &:hover
    background: $hover-primary
    color: $text-on-primary
    box-shadow: $shadow-md
    transform: translateY(-2px)
    
  // Focus states (accessibility)
  &:focus
    outline: 2px solid $focus-ring
    outline-offset: 2px
    
  // Active states
  &:active
    background: $active-primary
    transform: translateY(0)
    
  // Disabled states
  &:disabled
    background: $surface-secondary
    color: $text-disabled
    cursor: not-allowed
    opacity: 0.6
```

#### Step 6: Add Component Variants
```sass
.my-component
  // Size variants
  &--small
    @include padding-sm
    font-size: $font-size-sm
    
    @include mobile-only
      @include padding-xs
      
  &--large
    @include padding-xl
    font-size: $font-size-lg
    
  // Status variants
  &--success
    background: $status-success-bg
    color: $status-success
    border-color: $color-success
    
  &--error
    background: $status-error-bg
    color: $status-error
    border-color: $color-error
    
  // Theme variants
  &--outlined
    background: transparent
    border: 2px solid $border-primary
    
  &--filled
    background: $color-primary
    color: $text-on-primary
    border: none
```

### Angular Component Integration Pattern
```typescript
export class MyComponentComponent extends ApplicationPage {
  override onViewInit(): void {
    // Component initialization
    this.loadData();
  }
  
  private loadData(): void {
    this.request(this.dataService.getData(), {
      showToast: true,
      onSuccess: (data) => {
        this.data = data;
        this.setPageState('loaded');
      },
      onError: () => {
        this.setPageState('error');
      }
    });
  }
  
  // Manual animation triggering if needed
  triggerSuccessAnimation(): void {
    const element = document.querySelector('.my-component');
    element?.classList.add('animate-success');
  }
}
```

### HTML Template Patterns
```html
<!-- Semantic structure with accessibility -->
<div class="my-component" 
     [class.my-component--success]="isSuccess"
     [class.my-component--large]="size === 'large'"
     [attr.aria-label]="'COMPONENT.LABEL' | translate">
  
  <!-- Header with translation -->
  <div class="my-component__header">
    <h3>{{ 'COMPONENT.TITLE' | translate }}</h3>
  </div>
  
  <!-- Content with responsive behavior -->
  <div class="my-component__content">
    <p>{{ 'COMPONENT.DESCRIPTION' | translate }}</p>
  </div>
  
  <!-- Actions with direction support -->
  <div class="my-component__actions">
    <button mat-raised-button 
            color="primary"
            (click)="handleAction()"
            [disabled]="isLoading">
      {{ 'COMMON.SAVE' | translate }}
    </button>
  </div>
</div>
```

### Complete Component Example
```sass
// user-card.component.sass
@use '../../../styles/_all' as *

.user-card
  // Foundation
  background: $surface-primary
  border: 1px solid $border-primary
  border-radius: $border-radius-lg
  box-shadow: $shadow-sm
  transition: $transition-normal
  
  // Responsive spacing
  @include padding-lg
  @include margin-bottom-md
  
  // Direction support
  @include text-align-start
  
  // Responsive behavior
  @include mobile-only
    @include padding-md
    
  @include desktop-up
    display: flex
    align-items: center
    @include gap-lg
    
  // Interactive states
  &:hover
    box-shadow: $shadow-md
    transform: translateY(-2px)
    
  // Child elements
  &__avatar
    width: 64px
    height: 64px
    border-radius: $border-radius-full
    @include margin-end($spacing-md)
    
    @include mobile-only
      width: 48px
      height: 48px
      
  &__info
    flex: 1
    
  &__name
    font-size: $font-size-lg
    font-weight: $font-weight-semibold
    color: $text-primary
    @include margin-bottom-xs
    
  &__email
    color: $text-secondary
    font-size: $font-size-sm
    
  &__actions
    display: flex
    @include gap-sm
    
    @include mobile-only
      flex-direction: column
      @include gap-xs
      margin-top: $spacing-md
      
  // Variants
  &--premium
    border: 2px solid $color-primary
    background: rgba($color-primary, 0.05)
    
  &--inactive
    opacity: 0.6
    
    .user-card__name
      color: $text-muted
      text-decoration: line-through
```

## Modular SASS Architecture Guide

### Complete SASS System Overview

This project uses a sophisticated modular SASS architecture with domain-specific files that work together seamlessly. Each file manages its own area of responsibility while providing variables, mixins, and utilities for component development.

#### **File Structure & Responsibilities**

```
src/styles/
├── _all.sass             # ⭐ MASTER IMPORT - forwards all modules (use this!)
├── _variables.sass        # SASS variables referencing CSS custom properties  
├── _responsive.sass       # Breakpoints, responsive spacing & mixins
├── _direction.sass       # RTL/LTR support with direction-aware mixins
├── _theme.sass           # Colors, typography, surfaces & theme switching
├── animations.sass      # Animation system with utility classes (imported via _all.sass)
├── styles.sass          # Utility classes using all above systems
├── layout.sass          # Layout components using modular system
└── components/
    ├── button.sass      # Button styles using @use '../_all' as *
    ├── form.sass        # Form styles using @use '../_all' as *
    └── table.sass       # Table styles using @use '../_all' as *
```

### **How to Create New Components Using This Architecture**

#### **Step 1: Import the Modular System**
```sass
// CORRECT: Import the unified system (includes all modules)
@use '../_all' as *

// DEPRECATED: Don't import individual modules (causes conflicts)
// @use '../_variables' as *
// @use '../_responsive' as *
// @use '../_direction' as *
// @use '../_animations' as *
```

#### **Step 2: Use Responsive Spacing (Auto-scaling)**
The responsive system provides spacing that automatically adapts to screen size:

```sass
.my-component
  // These automatically scale: mobile (smaller) → desktop (larger)
  @include padding-md        // Mobile: 12px → Desktop: 32px
  @include margin-lg         // Mobile: 16px → Desktop: 48px
  @include gap-sm           // Mobile: 8px → Desktop: 16px
  
  // Manual responsive overrides if needed
  @include mobile-only
    @include padding-sm     // Force smaller padding on mobile
    
  @include desktop-up
    @include padding-xl     // Force larger padding on desktop
```

#### **Step 3: Use Theme Colors & Typography**
Access all theme variables through the variables system:

```sass
.my-component
  // Colors (automatically theme-aware: light/dark/high-contrast)
  background-color: $surface-primary
  color: $text-primary
  border: 1px solid $border-primary
  
  // Status colors
  &.success
    background-color: $status-success-bg
    color: $status-success
    
  // Typography (responsive font sizes)
  font-family: $font-family-primary
  font-size: $font-size-base        // Automatically responsive
  font-weight: $font-weight-medium
  line-height: $line-height-normal
  
  // Interactive states
  &:hover
    background-color: $hover-primary
    color: $text-on-primary
```

#### **Step 4: Add Direction Support (RTL/LTR)**
Use direction-aware mixins for international support:

```sass
.my-component
  @include text-align-start      // Left in LTR, Right in RTL
  @include margin-start($spacing-md)  // margin-left in LTR, margin-right in RTL
  @include padding-end($spacing-sm)   // padding-right in LTR, padding-left in RTL
  
  .icon
    @include text-align-end      // Right in LTR, Left in RTL
    
  // Manual direction handling if needed
  [dir="ltr"] &
    margin-left: $spacing-lg
    
  [dir="rtl"] &
    margin-right: $spacing-lg
```

#### **Step 5: Use Responsive Breakpoints**
Apply responsive behavior with semantic mixins:

```sass
.my-component
  // Mobile-first base styles
  display: block
  @include padding-sm
  
  // Tablet and up
  @include tablet-up
    display: flex
    @include padding-md
    
  // Laptop and up  
  @include laptop-up
    @include padding-lg
    max-width: 800px
    
  // Desktop only
  @include desktop-only
    max-width: 1000px
    
  // Mobile only overrides
  @include mobile-only
    display: block !important
    @include padding-xs
```

#### **Step 6: Apply Consistent Styling Patterns**
Use established patterns from the system:

```sass
.my-component
  // Card-like appearance
  background: $surface-primary
  border-radius: $border-radius-md
  box-shadow: $shadow-sm
  @include padding-lg
  transition: $transition-normal
  
  &:hover
    box-shadow: $shadow-md
    transform: translateY(-2px)
    
  // Input-like appearance
  &.input-style
    border: 1px solid $border-primary
    border-radius: $border-radius-sm
    @include padding-sm
    
    &:focus
      border-color: $border-focus
      box-shadow: 0 0 0 2px rgba($color-primary, 0.2)
      
  // Button-like appearance
  &.button-style
    background: $btn-primary-bg
    color: $btn-primary-text
    border: none
    border-radius: $border-radius-sm
    @include padding-sm
    font-weight: $font-weight-medium
    cursor: pointer
    transition: $transition-fast
    
    &:hover
      background: $btn-primary-hover
      transform: translateY(-1px)
```

### **Key Benefits of This Architecture**

1. **Automatic Responsive Scaling**: Spacing and fonts adapt to screen size automatically
2. **Theme Awareness**: All colors work with light/dark/high-contrast themes
3. **Direction Support**: Components work in RTL and LTR languages
4. **Consistent Patterns**: Reusable mixins ensure consistency
5. **Maintainable**: Changes to core system propagate to all components
6. **Performance**: CSS custom properties enable efficient theme switching

### **Best Practices for Component Development**

1. **Always import the modular system**: `@use '../_all' as *`
2. **Use responsive mixins**: `@include padding-md` instead of fixed values
3. **Leverage theme variables**: `$surface-primary` instead of hardcoded colors  
4. **Add direction support**: Use `@include text-align-start` for international apps
5. **Follow BEM methodology**: `.component__element--modifier` naming
6. **Include responsive breakpoints**: Test on mobile, tablet, desktop
7. **Use semantic color names**: `$status-success` instead of `$color-green`
8. **Apply consistent patterns**: Follow established card/button/input patterns

This modular architecture ensures all components are consistent, maintainable, accessible, and perform well across all devices and themes.

## Comprehensive Validation System (`src/app/core/validators/`)

### **Custom Validators**

#### **PasswordValidator** - Password Validation & Matching
```typescript
export class PasswordValidator {
  // Password confirmation matching
  static MatchValidator(password: string, confirmPassword: string): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      const passwordControl = formGroup.get(password);
      const confirmPasswordControl = formGroup.get(confirmPassword);
      
      if (!passwordControl || !confirmPasswordControl) {
        return null;
      }
      
      if (passwordControl.value !== confirmPasswordControl.value) {
        confirmPasswordControl.setErrors({ passwordMismatch: true });
        return { passwordMismatch: true };
      }
      
      return null;
    };
  }
  
  // Password strength validation
  static PasswordStrength(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) return null;
      
      const hasUpperCase = /[A-Z]/.test(value);
      const hasLowerCase = /[a-z]/.test(value);
      const hasNumeric = /[0-9]/.test(value);
      const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value);
      const isValidLength = value.length >= 8;
      
      const isValid = hasUpperCase && hasLowerCase && hasNumeric && hasSpecial && isValidLength;
      
      if (!isValid) {
        return {
          passwordStrength: {
            hasUpperCase,
            hasLowerCase,
            hasNumeric,
            hasSpecial,
            isValidLength
          }
        };
      }
      
      return null;
    };
  }
}
```

#### **DateValidator** - Date Range & Format Validation
```typescript
export class DateValidator {
  // Date range validation
  static DateRange(startDateField: string, endDateField: string): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      const startDate = formGroup.get(startDateField)?.value;
      const endDate = formGroup.get(endDateField)?.value;
      
      if (startDate && endDate && new Date(startDate) >= new Date(endDate)) {
        return { dateRange: true };
      }
      
      return null;
    };
  }
  
  // Minimum age validation
  static MinAge(minAge: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      
      const birthDate = new Date(control.value);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      
      if (age < minAge) {
        return { minAge: { requiredAge: minAge, actualAge: age } };
      }
      
      return null;
    };
  }
  
  // Future date validation
  static FutureDate(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      
      const inputDate = new Date(control.value);
      const today = new Date();
      
      if (inputDate <= today) {
        return { futureDate: true };
      }
      
      return null;
    };
  }
}
```

#### **RegexPattern** - Predefined Regex Patterns
```typescript
export class RegexPattern {
  // Basic patterns
  static ALPHA_NUMERIC = '^[a-zA-Z0-9_]*$';
  static EMAIL = '[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$';
  static PASSWORD = '(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\\d$@$!%*?&].{8,}';
  static NAME_REGEX = /(^[\p{L}\d'\.\s\-]*$)/u;
  static URL = 'https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_\\+.~#?&//=]*)';
  
  // Phone patterns
  static PHONE_US = '^(\\+1\\s?)?\\(?[0-9]{3}\\)?[\\s.-]?[0-9]{3}[\\s.-]?[0-9]{4}$';
  static PHONE_INTERNATIONAL = '^\\+[1-9]\\d{1,14}$';
  
  // Financial patterns
  static CREDIT_CARD = '^(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|3[47][0-9]{13}|3[0-9]{13}|6(?:011|5[0-9]{2})[0-9]{12})$';
  static CURRENCY = '^\\$?[0-9]{1,3}(,[0-9]{3})*(\\.\\d{2})?$';
  
  // Address patterns
  static ZIP_CODE_US = '^[0-9]{5}(-[0-9]{4})?$';
  static POSTAL_CODE_CA = '^[A-Za-z]\\d[A-Za-z] \\d[A-Za-z]\\d$';
  
  // Social security
  static SSN = '^\\d{3}-\\d{2}-\\d{4}$';
  
  // Create validator from pattern
  static createValidator(pattern: string, error: string = 'pattern'): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      
      const regex = new RegExp(pattern);
      if (!regex.test(control.value)) {
        return { [error]: { actualValue: control.value, requiredPattern: pattern } };
      }
      
      return null;
    };
  }
}
```

## Comprehensive Models & Interfaces

### **Base Models** (`src/app/shared/models/`)

#### **ApplicationModel** - Base Model Class
```typescript
export abstract class ApplicationModel {
  id?: string | number;
  selected?: boolean;
  editMode?: boolean;
  createdAt?: string;
  updatedAt?: string;
  
  // Dynamic properties
  [key: string]: any;
  
  // Model utilities
  clone(): this {
    return Object.assign(Object.create(Object.getPrototypeOf(this)), this);
  }
  
  equals(other: ApplicationModel): boolean {
    return this.id === other.id;
  }
  
  toJSON(): any {
    const obj: any = {};
    for (const key in this) {
      if (this.hasOwnProperty(key) && key !== 'selected' && key !== 'editMode') {
        obj[key] = this[key];
      }
    }
    return obj;
  }
}
```

#### **API Response Models**
```typescript
// Success response wrapper
export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  message?: string;
  meta?: {
    pagination?: PaginationMeta;
    filters?: any;
    sort?: any;
  };
}

// Error response wrapper
export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
    field?: string;
  };
  errors?: ValidationError[];
}

// Generic API response
export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

// Pagination metadata
export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// Validation error
export interface ValidationError {
  field: string;
  message: string;
  code: string;
  value?: any;
}
```

### **Authentication Models** (`src/app/auth/models/`)

#### **User & Authentication Models**
```typescript
export interface User extends ApplicationModel {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName?: string;
  avatar?: string;
  userType: UserType;
  permissions: Permission[];
  isActive: boolean;
  isEmailVerified: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: 'Bearer';
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
  confirmPassword: string;
}
```

## HTTP Interceptors Architecture (`src/app/shared/interceptors/`)

### **AuthInterceptor** - Token Injection
```typescript
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private tokenService: TokenService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Skip auth for certain URLs
    const skipAuth = this.shouldSkipAuth(req.url);
    if (skipAuth) {
      return next.handle(req);
    }

    // Add Bearer token
    const token = this.tokenService.getAccessToken();
    if (token) {
      const authReq = req.clone({
        headers: req.headers.set('Authorization', `Bearer ${token}`)
      });
      return next.handle(authReq);
    }

    return next.handle(req);
  }

  private shouldSkipAuth(url: string): boolean {
    const skipUrls = ['/auth/login', '/auth/register', '/auth/refresh'];
    return skipUrls.some(skipUrl => url.includes(skipUrl));
  }
}
```

### **ErrorInterceptor** - Centralized Error Handling
```typescript
@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(
    private alertService: AlertService,
    private router: Router,
    private tokenService: TokenService
  ) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred';

        if (error.error instanceof ErrorEvent) {
          // Client-side error
          errorMessage = error.error.message;
        } else {
          // Server-side error
          switch (error.status) {
            case 400:
              errorMessage = 'Bad Request';
              break;
            case 401:
              errorMessage = 'Unauthorized';
              this.handleUnauthorized();
              break;
            case 403:
              errorMessage = 'Forbidden';
              break;
            case 404:
              errorMessage = 'Not Found';
              break;
            case 500:
              errorMessage = 'Internal Server Error';
              break;
            default:
              errorMessage = error.error?.message || `Error Code: ${error.status}`;
          }
        }

        // Show error notification
        if (error.status !== 401) { // Don't show notification for auth errors
          this.alertService.error(errorMessage);
        }

        return throwError(() => error);
      })
    );
  }

  private handleUnauthorized(): void {
    this.tokenService.clearTokens();
    this.router.navigate(['/login']);
  }
}
```

### **LoadingInterceptor** - Loading State Management
```typescript
@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  private loadingRequests = 0;

  constructor(private loadingService: LoadingService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Skip loading for certain requests
    if (req.headers.has('X-Skip-Loading')) {
      return next.handle(req);
    }

    this.loadingRequests++;
    this.loadingService.setLoading(true);

    return next.handle(req).pipe(
      finalize(() => {
        this.loadingRequests--;
        if (this.loadingRequests === 0) {
          this.loadingService.setLoading(false);
        }
      })
    );
  }
}
```

**Integration**: Used with Angular's reactive forms for client-side validation, with backend error mapping via `setValidation()` method.

## Comprehensive Permission & Authorization System

### **Permission Management** (`src/app/auth/enums/`)

#### **Permission Enum** - Granular Permissions
```typescript
export enum Permission {
  // User Management
  VIEW_USERS = 'VIEW_USERS',
  CREATE_USER = 'CREATE_USER',
  EDIT_USER = 'EDIT_USER',
  DELETE_USER = 'DELETE_USER',
  MANAGE_USER_ROLES = 'MANAGE_USER_ROLES',
  
  // Content Management
  VIEW_CONTENT = 'VIEW_CONTENT',
  CREATE_CONTENT = 'CREATE_CONTENT',
  EDIT_CONTENT = 'EDIT_CONTENT',
  DELETE_CONTENT = 'DELETE_CONTENT',
  PUBLISH_CONTENT = 'PUBLISH_CONTENT',
  
  // System Administration
  VIEW_SYSTEM_SETTINGS = 'VIEW_SYSTEM_SETTINGS',
  EDIT_SYSTEM_SETTINGS = 'EDIT_SYSTEM_SETTINGS',
  VIEW_SYSTEM_LOGS = 'VIEW_SYSTEM_LOGS',
  MANAGE_INTEGRATIONS = 'MANAGE_INTEGRATIONS',
  
  // Dashboard & Analytics
  VIEW_DASHBOARD = 'VIEW_DASHBOARD',
  VIEW_ANALYTICS = 'VIEW_ANALYTICS',
  EXPORT_DATA = 'EXPORT_DATA',
  
  // File Management
  UPLOAD_FILES = 'UPLOAD_FILES',
  DELETE_FILES = 'DELETE_FILES',
  MANAGE_FILE_PERMISSIONS = 'MANAGE_FILE_PERMISSIONS',
}
```

#### **User Type Enum** - Role-Based Access
```typescript
export enum UserType {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  EDITOR = 'EDITOR',
  USER = 'USER',
  GUEST = 'GUEST'
}

// User type permissions mapping
export const UserTypePermissions: Record<UserType, Permission[]> = {
  [UserType.SUPER_ADMIN]: Object.values(Permission), // All permissions
  [UserType.ADMIN]: [
    Permission.VIEW_USERS,
    Permission.CREATE_USER,
    Permission.EDIT_USER,
    Permission.DELETE_USER,
    Permission.VIEW_CONTENT,
    Permission.CREATE_CONTENT,
    Permission.EDIT_CONTENT,
    Permission.DELETE_CONTENT,
    Permission.PUBLISH_CONTENT,
    Permission.VIEW_DASHBOARD,
    Permission.VIEW_ANALYTICS,
    Permission.UPLOAD_FILES,
    Permission.DELETE_FILES,
  ],
  [UserType.MANAGER]: [
    Permission.VIEW_USERS,
    Permission.VIEW_CONTENT,
    Permission.CREATE_CONTENT,
    Permission.EDIT_CONTENT,
    Permission.PUBLISH_CONTENT,
    Permission.VIEW_DASHBOARD,
    Permission.VIEW_ANALYTICS,
    Permission.UPLOAD_FILES,
  ],
  [UserType.EDITOR]: [
    Permission.VIEW_CONTENT,
    Permission.CREATE_CONTENT,
    Permission.EDIT_CONTENT,
    Permission.VIEW_DASHBOARD,
    Permission.UPLOAD_FILES,
  ],
  [UserType.USER]: [
    Permission.VIEW_CONTENT,
    Permission.VIEW_DASHBOARD,
  ],
  [UserType.GUEST]: [
    Permission.VIEW_CONTENT,
  ]
};
```

### **Authorization Directive** (`src/app/auth/directives/`)

#### **AppAuthorize Directive** - Template-Level Access Control
```typescript
@Directive({
  selector: '[appAuthorize]',
  standalone: true
})
export class AppAuthorizeDirective implements OnInit, OnDestroy {
  private permissions: Permission[] = [];
  private userTypes: UserType[] = [];
  private requireAll = false;
  private hasView = true;
  private subscription = new Subscription();

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private authService: AuthService
  ) {}

  @Input() set appAuthorize(permissions: Permission[] | Permission) {
    this.permissions = Array.isArray(permissions) ? permissions : [permissions];
    this.updateView();
  }

  @Input() set appAuthorizeUserType(userTypes: UserType[] | UserType) {
    this.userTypes = Array.isArray(userTypes) ? userTypes : [userTypes];
    this.updateView();
  }

  @Input() set appAuthorizeRequireAll(requireAll: boolean) {
    this.requireAll = requireAll;
    this.updateView();
  }

  ngOnInit(): void {
    // Watch for authentication changes
    this.subscription.add(
      this.authService.getCurrentUser().subscribe(() => {
        this.updateView();
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  private updateView(): void {
    const hasAccess = this.checkAccess();

    if (hasAccess && !this.hasView) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (!hasAccess && this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
    }
  }

  private checkAccess(): boolean {
    // Check user type access
    if (this.userTypes.length > 0) {
      const currentUser = this.authService.getCurrentUserSync();
      if (!currentUser || !this.userTypes.includes(currentUser.userType)) {
        return false;
      }
    }

    // Check permission access
    if (this.permissions.length > 0) {
      if (this.requireAll) {
        return this.permissions.every(permission => 
          this.authService.hasPermission(permission)
        );
      } else {
        return this.permissions.some(permission => 
          this.authService.hasPermission(permission)
        );
      }
    }

    return true;
  }
}
```

**Usage Examples:**
```html
<!-- Permission-based -->
<button *appAuthorize="'EDIT_USER'">Edit User</button>

<!-- Multiple permissions (OR logic) -->
<button *appAuthorize="['VIEW_USER', 'DELETE_USER']">User Actions</button>

<!-- Multiple permissions (AND logic) -->
<button *appAuthorize="['EDIT_USER', 'DELETE_USER']" [appAuthorizeRequireAll]="true">
  Advanced Actions
</button>

<!-- Role-based -->
<div *appAuthorizeUserType="'ADMIN'">Admin Only Content</div>

<!-- Combined permission and role -->
<button *appAuthorize="'DELETE_USER'" [appAuthorizeUserType]="['ADMIN', 'SUPER_ADMIN']">
  Delete User
</button>
```

### **Route Guards** (`src/app/auth/guards/`)

#### **AuthGuard** - Authentication & Authorization Guard
```typescript
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate, CanActivateChild {
  constructor(
    private authService: AuthService,
    private router: Router,
    private alertService: AlertService
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    return this.checkAccess(route, state.url);
  }

  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    return this.canActivate(childRoute, state);
  }

  private checkAccess(route: ActivatedRouteSnapshot, url: string): boolean {
    // Check authentication
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: url } });
      return false;
    }

    // Check permissions
    const requiredPermissions = route.data['permissions'] as Permission[];
    if (requiredPermissions?.length) {
      const hasPermission = requiredPermissions.some(permission => 
        this.authService.hasPermission(permission)
      );
      
      if (!hasPermission) {
        this.alertService.error('You do not have permission to access this page');
        this.router.navigate(['/dashboard']);
        return false;
      }
    }

    // Check user types
    const requiredUserTypes = route.data['userTypes'] as UserType[];
    if (requiredUserTypes?.length) {
      const currentUser = this.authService.getCurrentUserSync();
      const hasUserType = currentUser && requiredUserTypes.includes(currentUser.userType);
      
      if (!hasUserType) {
        this.alertService.error('You do not have permission to access this page');
        this.router.navigate(['/dashboard']);
        return false;
      }
    }

    return true;
  }
}
```

#### **RoleGuard** - Role-Based Route Protection
```typescript
@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router,
    private alertService: AlertService
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const requiredRoles = route.data['roles'] as UserType[];
    
    if (!requiredRoles?.length) {
      return true;
    }

    const currentUser = this.authService.getCurrentUserSync();
    if (!currentUser) {
      this.router.navigate(['/login']);
      return false;
    }

    const hasRequiredRole = requiredRoles.includes(currentUser.userType);
    if (!hasRequiredRole) {
      this.alertService.error('Access denied: Insufficient privileges');
      this.router.navigate(['/dashboard']);
      return false;
    }

    return true;
  }
}
```

**Route Configuration Example:**
```typescript
const routes: Routes = [
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { 
      roles: [UserType.ADMIN, UserType.SUPER_ADMIN],
      permissions: [Permission.VIEW_SYSTEM_SETTINGS]
    }
  },
  {
    path: 'users',
    component: UserManagementComponent,
    canActivate: [AuthGuard],
    data: { 
      permissions: [Permission.VIEW_USERS, Permission.EDIT_USER]
    }
  }
];
```

### **Permission Helper Service**
```typescript
@Injectable({
  providedIn: 'root'
})
export class PermissionService {
  constructor(private authService: AuthService) {}

  // Check single permission
  hasPermission(permission: Permission): boolean {
    return this.authService.hasPermission(permission);
  }

  // Check multiple permissions (OR logic)
  hasAnyPermission(permissions: Permission[]): boolean {
    return permissions.some(permission => this.hasPermission(permission));
  }

  // Check multiple permissions (AND logic)
  hasAllPermissions(permissions: Permission[]): boolean {
    return permissions.every(permission => this.hasPermission(permission));
  }

  // Check user type
  hasUserType(userType: UserType): boolean {
    const currentUser = this.authService.getCurrentUserSync();
    return currentUser?.userType === userType;
  }

  // Check multiple user types
  hasAnyUserType(userTypes: UserType[]): boolean {
    const currentUser = this.authService.getCurrentUserSync();
    return currentUser ? userTypes.includes(currentUser.userType) : false;
  }

  // Get user permissions
  getUserPermissions(): Permission[] {
    const currentUser = this.authService.getCurrentUserSync();
    return currentUser?.permissions || [];
  }

  // Check if user is admin
  isAdmin(): boolean {
    return this.hasAnyUserType([UserType.ADMIN, UserType.SUPER_ADMIN]);
  }

  // Check if user can perform action on resource
  canPerformAction(action: Permission, resourceOwnerId?: string): boolean {
    const currentUser = this.authService.getCurrentUserSync();
    
    // Super admin can do everything
    if (currentUser?.userType === UserType.SUPER_ADMIN) {
      return true;
    }

    // Check basic permission
    if (!this.hasPermission(action)) {
      return false;
    }

    // If resource has owner, check if user owns it or has admin privileges
    if (resourceOwnerId) {
      return currentUser?.id === resourceOwnerId || this.isAdmin();
    }

    return true;
  }
}
```

### Advanced Services Architecture  
Key services in `src/app/shared/services/`:

- **HttpService**: Centralized HTTP client with interceptors
- **AlertService**: Toast notifications and alerts using SweetAlert2
- **DialogService**: Modal dialog management with Angular Material
- **ThemeService**: Dynamic theme switching and management
- **DirectionService**: RTL/LTR direction handling for internationalization
- **ResponsiveService**: Responsive design utilities and breakpoint detection
- **ErrorService**: Centralized error handling and logging
- **ToasterService**: Advanced toast notification system

## Project Structure Deep Dive

### Complete Project Structure
```
starter-kit/
├── .github/
│   └── copilot-instructions.md # Complete project documentation & AI guidance
├── .vscode/                    # VS Code configuration
│   ├── extensions.json         # Recommended extensions
│   ├── launch.json            # Debug configuration
│   ├── settings.json          # Workspace settings
│   └── tasks.json             # Build tasks
├── public/
│   └── favicon.ico            # Application favicon
├── src/
│   ├── app/
│   │   ├── auth/                    # Authentication & Authorization System
│   │   │   ├── directives/          # Authorization directive (appAuthorize)
│   │   │   │   ├── authorize.directive.ts # Permission-based UI control
│   │   │   │   └── index.ts         # Barrel exports
│   │   │   ├── enums/              # Permission & user type enums
│   │   │   │   ├── permission.enum.ts    # Granular permissions system
│   │   │   │   ├── user-type.enum.ts     # Role-based access control
│   │   │   │   ├── user-type.model.ts    # User type mappings
│   │   │   │   └── index.ts         # Barrel exports
│   │   │   ├── guards/             # Route protection
│   │   │   │   └── auth.guard.ts   # Authentication & authorization guard
│   │   │   ├── interceptors/       # HTTP interceptors
│   │   │   │   ├── auth.interceptor.ts   # Bearer token injection
│   │   │   │   └── index.ts        # Barrel exports
│   │   │   ├── models/             # Authentication data models
│   │   │   │   ├── auth-response.model.ts # Login response structure
│   │   │   │   ├── auth-user.model.ts     # User model with permissions
│   │   │   │   ├── refresh-request.model.ts # Token refresh model
│   │   │   │   └── index.ts        # Barrel exports
│   │   │   └── services/           # Authentication services
│   │   │       ├── auth.service.ts # Core authentication logic
│   │   │       ├── session.service.ts # Session management
│   │   │       ├── token.service.ts   # JWT token handling
│   │   │       └── index.ts       # Barrel exports
│   │   ├── core/                   # Core application services & configuration
│   │   │   ├── enums/              # Core enumerations
│   │   │   │   ├── endpoint.enum.ts    # Centralized API endpoints
│   │   │   │   └── index.ts       # Barrel exports
│   │   │   ├── models/             # Core data models
│   │   │   │   ├── config.model.ts     # Application configuration
│   │   │   │   └── index.ts       # Barrel exports
│   │   │   ├── pipes/              # Global transformation pipes
│   │   │   │   ├── json-pretty.pipe.ts # JSON formatting pipe
│   │   │   │   └── index.ts       # Barrel exports
│   │   │   ├── services/           # Core application services
│   │   │   │   ├── ckeditor.adapter.ts  # Rich text editor adapter
│   │   │   │   ├── config.service.ts    # App configuration service
│   │   │   │   ├── custom-upload.adapter.ts # File upload adapter
│   │   │   │   └── index.ts       # Barrel exports
│   │   │   └── validators/         # Custom form validators
│   │   │       ├── date-validator.ts    # Date validation logic
│   │   │       ├── password-matcher.validator.ts # Password confirmation
│   │   │       ├── password-validator.ts # Password strength validation
│   │   │       ├── regex-pattern.ts     # Predefined regex patterns
│   │   │       └── index.ts       # Barrel exports
│   │   ├── layout/                 # Layout & UI Structure Components
│   │   │   ├── custom-theme/       # Theme customization components
│   │   │   ├── dashboard/          # Admin dashboard layout
│   │   │   │   ├── dashboard.component.ts
│   │   │   │   ├── dashboard.component.html
│   │   │   │   └── dashboard.component.sass # Modern responsive design
│   │   │   ├── footer/             # Application footer
│   │   │   │   ├── footer.component.ts
│   │   │   │   ├── footer.component.html
│   │   │   │   └── footer.component.sass   # Responsive footer design
│   │   │   ├── models/             # Layout-specific models
│   │   │   ├── nav/                # Navigation components
│   │   │   │   ├── nav.component.ts
│   │   │   │   ├── nav.component.html
│   │   │   │   └── nav.component.sass      # Modern navigation patterns
│   │   │   ├── navbar/             # Top navigation bar
│   │   │   │   ├── navbar.component.ts
│   │   │   │   ├── navbar.component.html
│   │   │   │   └── navbar.component.sass   # Responsive navbar
│   │   │   ├── notification/       # Notification system components
│   │   │   ├── sidenav/            # Collapsible sidebar navigation
│   │   │   │   ├── sidenav.component.ts
│   │   │   │   ├── sidenav.component.html
│   │   │   │   └── sidenav.component.sass  # Modern sidebar design
│   │   │   └── website/            # Public website layout wrapper
│   │   │       ├── website.component.ts
│   │   │       ├── website.component.html
│   │   │       └── website.component.sass  # Website layout structure
│   │   ├── main/                   # Main Application Pages
│   │   │   ├── admin-dashboard/    # Administrative dashboard
│   │   │   │   ├── admin-dashboard.component.ts
│   │   │   │   ├── admin-dashboard.component.html
│   │   │   │   └── admin-dashboard.component.sass # Modern dashboard cards
│   │   │   └── starter-page/       # Default application pages
│   │   │       ├── models/         # Starter page models
│   │   │       │   ├── starter-page.model.ts
│   │   │       │   └── index.ts
│   │   │       ├── starter-page/   # Main starter page component
│   │   │       │   ├── starter-page.component.ts
│   │   │       │   ├── starter-page.component.html
│   │   │       │   └── starter-page.component.sass
│   │   │       └── view-starter-page/ # Starter page view component
│   │   │           ├── view-starter-page.component.ts
│   │   │           ├── view-starter-page.component.html
│   │   │           └── view-starter-page.component.sass
│   │   ├── shared/                 # Shared Components & Services
│   │   │   ├── base/               # Base classes for consistent architecture
│   │   │   │   ├── application-component.component.ts # Base component class
│   │   │   │   ├── application-dialog.component.ts    # Base dialog class
│   │   │   │   ├── application-page.component.ts      # Base page class
│   │   │   │   ├── application-service.component.ts   # Base service class
│   │   │   │   └── index.ts        # Barrel exports
│   │   │   ├── components/         # Reusable UI components
│   │   │   │   ├── dialog-wrapper/ # Standardized dialog container
│   │   │   │   ├── dynamic-table/  # Advanced data table component
│   │   │   │   ├── page-wrapper/   # Standard page layout wrapper
│   │   │   │   └── toaster/        # Toast notification component
│   │   │   ├── handlers/           # Global event & error handlers
│   │   │   │   ├── global-error.handler.ts # Application-wide error handling
│   │   │   │   └── index.ts        # Barrel exports
│   │   │   ├── interceptors/       # HTTP request/response interceptors
│   │   │   │   ├── error.interceptor.ts    # HTTP error standardization
│   │   │   │   ├── loading.interceptor.ts  # Loading state management
│   │   │   │   └── index.ts        # Barrel exports
│   │   │   ├── models/             # Shared data models & interfaces
│   │   │   │   ├── config.model.ts     # Configuration interfaces
│   │   │   │   ├── dialog-config.model.ts # Dialog configuration
│   │   │   │   ├── error.model.ts      # Error handling models
│   │   │   │   ├── model.model.ts      # Base model interface
│   │   │   │   ├── request.model.ts    # API request models
│   │   │   │   ├── response.model.ts   # API response models
│   │   │   │   ├── state-aware.model.ts # State management interfaces
│   │   │   │   └── index.ts        # Barrel exports
│   │   │   ├── services/           # Shared application services
│   │   │   │   ├── alert.service.ts    # SweetAlert2 integration
│   │   │   │   ├── dialog.service.ts   # Modal dialog management
│   │   │   │   ├── direction.service.ts # RTL/LTR direction handling
│   │   │   │   ├── error.service.ts    # Centralized error processing
│   │   │   │   ├── http.service.ts     # HTTP client abstraction
│   │   │   │   ├── theme.service.ts    # Dynamic theme management
│   │   │   │   ├── toaster.service.ts  # Advanced toast notifications
│   │   │   │   └── index.ts        # Barrel exports
│   │   │   └── utils/              # Utility functions & helpers
│   │   │       ├── array.util.ts       # Array manipulation utilities
│   │   │       ├── datetime.util.ts    # Date/time formatting utilities
│   │   │       ├── encrypted.util.ts   # Encryption/decryption utilities
│   │   │       ├── form.util.ts        # Form validation utilities
│   │   │       ├── function.util.ts    # Function composition utilities
│   │   │       ├── string.util.ts      # String manipulation utilities
│   │   │       └── index.ts        # Barrel exports
│   │   ├── storage/                # Storage Abstraction Layer
│   │   │   ├── enums/              # Storage type enumerations
│   │   │   ├── local/              # LocalStorage implementation
│   │   │   ├── service/            # Storage service implementations
│   │   │   │   ├── storage.service.ts          # Main storage service
│   │   │   │   ├── storage-publisher.service.ts # Storage publisher interface
│   │   │   │   └── index.ts        # Barrel exports
│   │   │   └── storage.publisher.ts # Storage interface contract
│   │   ├── website/                # Public Website Pages
│   │   │   ├── forgot-password/    # Password recovery flow
│   │   │   ├── home/               # Homepage with hero section
│   │   │   ├── login/              # User authentication page
│   │   │   ├── registration/       # User registration flow
│   │   │   ├── reset-password/     # Password reset flow
│   │   │   └── verify-email/       # Email verification flow
│   ├── assets/                     # Static Assets
│   │   ├── i18n/                   # Internationalization files
│   │   │   ├── en.json             # English translations
│   │   │   └── fr.json             # French translations
│   │   ├── images/                 # Static images organized by category
│   │   │   ├── base/               # Base application images
│   │   │   ├── category/           # Category-specific images
│   │   │   ├── feature/            # Feature showcase images
│   │   │   ├── home/               # Homepage images
│   │   │   ├── logo/               # Brand logos and icons
│   │   │   └── news/               # News and blog images
│   │   └── js/                     # External JavaScript files
│   │       └── script.js           # Animation system controller
│   ├── environments/               # Environment-specific configuration
│   │   ├── environment.ts          # Production environment
│   │   └── environment.development.ts # Development environment
│   └── styles/                     # Complete SASS Architecture System
│       ├── _all.sass               # ⭐ MASTER IMPORT (unified module system)
│       ├── _direction.sass         # RTL/LTR directional system with mixins
│       ├── _responsive.sass        # Responsive breakpoints & auto-scaling utilities
│       ├── _theme.sass             # Material Design 3.0 theme & color system
│       ├── _variables.sass         # Central variable repository (3000+ tokens)
│       ├── animations/             # Animation system modules
│       │   ├── button-animation.sass   # Button-specific animations
│       │   ├── card-animation.sass     # Card component animations
│       │   └── text-animation.sass     # Typography animations
│       ├── animations.sass         # Master animation file (60+ animations)
│       ├── components/             # Component-specific styling
│       │   ├── button.sass         # ✅ Complete button system (14 sections)
│       │   ├── form.sass           # ✅ Complete form system (20 sections)
│       │   └── table.sass          # ✅ Complete table system (22 sections)
│       ├── layout.sass             # ✅ Complete layout system (13 sections)
│       └── styles.sass             # 3000+ utility classes with all systems
├── .editorconfig                   # Editor configuration
├── .formatignore                   # Format exclusions
├── .gitignore                      # Git exclusions
├── .prettierignore                 # Prettier exclusions
├── .prettierrc                     # Prettier configuration
├── angular.json                    # Angular CLI configuration
├── eslint.config.js                # ESLint configuration with Angular rules
├── package.json                    # Dependencies and scripts
├── README.md                       # Project documentation
├── SASS_DESIGN_SYSTEM_GUIDE.md    # Complete SASS architecture guide
├── tsconfig.app.json               # TypeScript app configuration
├── tsconfig.json                   # TypeScript base configuration
└── tsconfig.spec.json              # TypeScript test configuration
```

## Development Workflow

### Build System & Configuration
- **Angular CLI 20+**: Latest Angular build system with standalone components
- **Sass Architecture**: Modular SCSS/Sass with component-specific styling
- **Environment Management**: Separate dev/prod configurations with file replacement
- **Asset Pipeline**: Optimized asset management with proper file organization
- **TypeScript Configuration**: Strict mode enabled with proper path mapping

### Available Scripts & Commands
```bash
# Development
npm start              # Development server (ng serve) on port 4200
npm run watch          # Build in watch mode
npm run build          # Production build with optimization

# Testing & Quality
npm test               # Unit tests via Karma/Jasmine
npm run lint           # ESLint with Angular-specific rules

# Package Management  
npm install            # Install all dependencies
npm audit              # Security audit
npm update             # Update dependencies
```

### Development Dependencies Overview
```json
{
  "dependencies": {
    "@angular/animations": "^20.3.0",      // Animations support
    "@angular/material": "^20.2.2",        // Material Design components
    "@angular/cdk": "^20.2.2",            // Component Dev Kit
    "@ng-select/ng-select": "^20.2.0",     // Advanced select component
    "@ngx-translate/core": "^17.0.0",      // Internationalization
    "crypto-js": "^4.2.0",                // Encryption utilities
    "sweetalert2": "^11.23.0",            // Beautiful alerts/toasts
    "rxjs": "~7.8.0"                      // Reactive programming
  },
  "devDependencies": {
    "@angular/cli": "^20.3.0",            // Angular CLI tools
    "eslint": "^9.33.0",                  // Code linting
    "angular-eslint": "20.2.0",           // Angular-specific ESLint rules
    "typescript": "~5.9.2",               // TypeScript compiler
    "karma": "~6.4.0"                     // Test runner
  }
}
```

### Styling Architecture & Conventions
- **Modular Sass Structure**: Well-organized SCSS/Sass files with clear separation of concerns
  ```
  src/styles/
  ├── _all.sass             # Master import file for all modules
  ├── variables.sass        # SASS variables referencing CSS custom properties
  ├── theme.sass           # Material Design 3.0 color system & typography
  ├── responsive.sass      # Responsive spacing & breakpoint system
  ├── layout.sass          # Layout components & containers
  ├── direction.sass       # RTL/LTR direction support with mixins
  ├── animations.sass      # Comprehensive animation system
  └── components/
      ├── button.sass      # Complete button component system
      ├── form.sass        # Comprehensive form styling
      └── table.sass       # Advanced table component styles
  ```
- **CSS Custom Properties**: Theme-aware variables with responsive scaling
- **Material Design Integration**: Custom Angular Material theming with brand colors
- **Responsive Design**: Mobile-first approach with semantic breakpoints
- **Comprehensive Animation System**: 60+ animations with JavaScript triggers
- **Component Styling**: Standardized component styles using modular architecture

## Key Configuration Files

### Angular Configuration (`angular.json`)
- **Custom build setup**: Modified with specific style includes and asset configurations
- **Sass compilation**: Inline style language set to Sass with global imports
- **Multi-environment**: File replacement strategy for environment switching
- **Asset optimization**: Image compression and file hashing for production builds
- **Source maps**: Enabled for development, disabled for production

### Extended Application Configuration (`src/app/app.config.ts`)
Comprehensive application bootstrap with advanced provider setup:

```typescript
export const appConfig: ApplicationConfig = {
    providers: [
        provideZoneChangeDetection({ eventCoalescing: true }),
        provideRouter(routes),
        provideHttpClient(withInterceptorsFromDi()),
        
        // Translation Configuration
        provideTranslateService({
            loader: provideTranslateHttpLoader({
                prefix: '/assets/i18n/',
                suffix: '.json',
            }),
            fallbackLang: 'en',
            lang: 'en',
        }),
        
        // HTTP Interceptor Chain
        {
            provide: HTTP_INTERCEPTORS,
            useClass: AuthInterceptor,        // Adds Bearer tokens
            multi: true,
        },
        {
            provide: HTTP_INTERCEPTORS,
            useClass: ErrorInterceptor,       // Standardizes error handling
            multi: true,
        },
    ],
};
```

**Key Features**:
- **Standalone architecture**: No NgModules, pure provider-based configuration
- **Interceptor chain**: Request/response transformation pipeline
- **Translation bootstrapping**: Automatic language detection and loading
- **HTTP client setup**: Configured with interceptors for authentication and error handling

### Internationalization & Localization
- **ngx-translate**: Complete i18n setup with JSON translation files
- **Supported languages**: English (default), French, with extensible architecture
- **Translation files**: `src/assets/i18n/` with structured key-value pairs
- **Language switching**: Service-based language detection and switching
- **Fallback strategy**: English as default with graceful degradation

### HTTP & API Configuration
- **Interceptor architecture**: Centralized request/response handling
- **Base URL management**: Environment-specific API endpoints
- **Error standardization**: Consistent `ApiErrorResponse` and `ApiSuccessResponse` models
- **Token management**: Automatic Bearer token injection via `AuthInterceptor`
- **Request timeout**: Configurable timeout with retry mechanisms

### Environment Management
```typescript
// Production environment
export const environment = {
    production: true,
    baseUrl: 'https://api.yourapp.com/',
    loggerUrl: 'https://api.yourapp.com/logger',
    encryptionKey: 'production-encryption-key',
};

// Development environment  
export const environment = {
    production: false,
    baseUrl: 'http://localhost:8080/api/',
    loggerUrl: 'http://localhost:8080/logger',
    encryptionKey: 'dev-encryption-key',
};
```

## Component Patterns

### Route Structure & Navigation
- **Nested routing**: Website components nested under `WebsiteComponent` layout
- **Lazy loading ready**: Architecture supports lazy-loaded feature modules  
- **Guard integration**: Auth guards can be easily added to route definitions
- **Route parameters**: Accessed via `ApplicationPage.getQueryParam()` and `getPathParam()`
- **Navigation helpers**: Built-in navigation methods with error handling

```typescript
// Example route configuration
const routes: Routes = [
  {
    path: '',
    component: WebsiteComponent,
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegistrationComponent }
    ]
  }
];
```

### Service Architecture & Patterns
- **Injectable services**: All services use `providedIn: 'root'` for optimal tree-shaking
- **Configuration service**: Centralized app configuration with environment-specific settings
- **Session management**: Persistent session handling with storage abstraction layer
- **HTTP service**: Standardized API communication with error handling and interceptors
- **Storage abstraction**: Pluggable storage providers (localStorage, sessionStorage, etc.)

### Layout System
- **Layout components**: Modular layouts for different application areas
  - `WebsiteComponent`: Public website layout with navbar and footer
  - `DashboardComponent`: Admin/authenticated user layout with sidenav
- **Theme integration**: Dynamic theme switching with Material Design
- **Responsive layouts**: Mobile-first responsive design patterns
- **Component composition**: Reusable layout components for consistent UI

## Development Notes

### Code Quality
- **ESLint**: Angular-specific linting rules configured
- **Prettier**: Code formatting with Angular HTML parser
- **TypeScript strict mode**: Enabled for better type safety

### Testing Setup
- **Karma + Jasmine**: Standard Angular testing stack
- **Coverage reporting**: Configured coverage collection
- **Component testing**: Test configuration includes Sass compilation

### Performance Considerations
- **Bundle optimization**: Production builds with optimization and hashing
- **Tree shaking**: Proper module imports for dead code elimination
- **Lazy loading**: Architecture supports route-based code splitting

## Important Files to Reference
- `src/app/app.config.ts` - Application bootstrap configuration
- `src/app/auth/enums/permission.enum.ts` - Complete permission definitions
- `src/app/shared/base/index.ts` - Base classes for components and services
- `src/app/shared/utils/index.ts` - Available utility functions
- `src/app/shared/interceptors/error.interceptor.ts` - Error handling patterns
- `src/app/shared/models/index.ts` - Model interfaces and types
- `angular.json` - Build configuration and asset management
- `src/environments/` - Environment-specific configurations

## Advanced Modular SASS Architecture Guide

### Complete SASS System Overview

This project uses a sophisticated modular SASS architecture with domain-specific files that work together seamlessly. Each file manages its own area of responsibility while providing variables, mixins, and utilities for component development.

#### **File Structure & Responsibilities**

```
src/styles/
├── _all.sass             # ⭐ MASTER IMPORT - forwards all modules (use this!)
├── _variables.sass       # SASS variables referencing CSS custom properties  
├── _responsive.sass      # Breakpoints, responsive spacing & mixins
├── _direction.sass       # RTL/LTR support with direction-aware mixins
├── _theme.sass          # Colors, typography, surfaces & theme switching
├── animation.sass       # Animation system with utility classes
├── styles.sass          # 3000+ utility classes using all above systems
├── layout.sass          # ✅ COMPLETE: Layout components using modular system
└── components/
    ├── button.sass      # ✅ COMPLETE: Comprehensive button system
    ├── form.sass        # ✅ COMPLETE: Complete form component system
    └── table.sass       # ✅ COMPLETE: Advanced table system with sorting/filtering
```

#### **Latest Implementation Status (All Systems Enhanced)**

**✅ FULLY IMPLEMENTED COMPONENTS:**

1. **layout.sass (13 major sections)**:
   - Container system (responsive containers with breakpoint max-widths)
   - Wrapper system (app layouts, content wrappers, main-content)
   - Header & navbar system (fixed headers, navigation, brand)
   - Sidebar system (collapsible, mobile-responsive, sticky)
   - Section & page system (structured content areas)
   - Modern CSS Grid system (12-column responsive grid)
   - Card system (consistent card components with hover effects)
   - Dashboard layouts (grid-based dashboard structure)
   - Utility layouts (flexbox, positioning, display utilities)
   - Responsive visibility (show/hide at specific breakpoints)
   - Print styles (print-optimized layouts)
   - Mobile optimizations (44px touch targets, iOS zoom prevention)
   - Accessibility enhancements (focus management, screen reader support)

2. **button.sass (14 major sections)**:
   - Base button styles with consistent theming and CSS custom properties
   - Button variants (primary, secondary, success, warning, error, info)
   - Outline variants (transparent with colored borders and hover effects)
   - Ghost & link variants (minimal styling with subtle interactions)
   - Button sizes (xs, sm, lg, xl with responsive behavior and auto-scaling)
   - Button modifiers (block, rounded, square, circle, icon positions)
   - Floating action button (FAB with positioning and shadow effects)
   - Button groups (horizontal and vertical grouping with border handling)
   - Loading states (spinner animations with theme support and accessibility)
   - Responsive behavior (mobile-optimized 44px touch targets, iOS compatibility)
   - Animations & hover effects (bounce, pulse, shake, glow with performance optimization)
   - Accessibility enhancements (focus rings, reduced motion support, screen reader compatibility)
   - Dark theme overrides (complete theme-aware button system)
   - Print styles (print-optimized button appearance)
   - Complete variable system integration with _variables.sass

3. **form.sass (20 major sections)**:
   - Form structure (form, form-group, form-row responsive layouts with CSS Grid)
   - Form labels (required markers, inline labels, help text with theme integration)
   - Base form controls (inputs with full theming integration and CSS custom properties)
   - Input sizes (sm, lg with responsive auto-scaling and consistent spacing)
   - Textarea controls (resizable with size variants and theme-aware styling)
   - Select controls (custom dropdown styling with SVG icons and accessibility)
   - Input groups (addon text, grouped inputs with seamless border handling)
   - Checkbox & radio controls (custom styled with SVG icons and smooth animations)
   - Switch controls (toggle switches with smooth animations and theme support)
   - Range inputs (custom slider styling with theme colors and accessibility)
   - File inputs (drag-and-drop styling, preview support, and upload indicators)
   - Floating labels (Material Design style floating labels with smooth transitions)
   - Validation states (success/error with icons, messages, and color coding)
   - Form layout helpers (horizontal, stacked, floating layouts with responsive grid)
   - Form actions (action button containers with responsive behavior and alignment)
   - Input variants (rounded, underline, minimal styles with theme integration)
   - Responsive behavior (iOS zoom prevention, 44px touch targets, mobile optimization)
   - Accessibility enhancements (focus rings, screen reader support, ARIA attributes)
   - Print styles (print-optimized form layouts)
   - Complete variable system integration with _variables.sass
   - Dark theme support (complete theme-aware form controls)

4. **table.sass (22 major sections)**:
   - Base table styles (responsive, themed tables with shadows and CSS custom properties)
   - Table sizes (sm, lg with responsive auto-scaling and consistent spacing)
   - Table variants (bordered, borderless, striped, hover, dark, light with theme support)
   - Table header variants (dark, light header styling with proper contrast ratios)
   - Row states & variants (active, selected, success, warning, error with semantic colors)
   - Cell variants (highlight, muted, status cells with icons and visual indicators)
   - Cell alignment (text and vertical alignment utilities with responsive behavior)
   - Responsive tables (horizontal scrolling, mobile stacking with data-label fallbacks)
   - Table utilities (fixed layout, condensed, no-wrap, break-words with performance optimization)
   - Sortable tables (clickable headers with sort indicators and hover states)
   - Table actions & controls (action buttons, toolbars with responsive layout and spacing)
   - Table pagination (pagination controls with info display and accessibility)
   - Table loading states (loading overlays, skeleton loading, empty states with animations)
   - Table filters (filter controls with responsive layout and form integration)
   - Expandable rows (collapsible row content with smooth animations and indicators)
   - Table selection (checkbox selection system with bulk actions and state management)
   - Mobile responsive tables (stacked mobile layout with data-label attributes and touch optimization)
   - Table scroll containers (x/y scrolling with sticky headers and shadow indicators)
   - Table animations (fade-in row animations with staggered delays and performance optimization)
   - Accessibility enhancements (ARIA support, screen reader improvements, keyboard navigation)
   - Print styles (print-optimized table layouts with page break handling)
   - Complete variable system integration with _variables.sass
   - Dark theme support (complete theme-aware table styling)

#### **Component Usage Examples**

**Layout System:**
```html
<!-- Responsive Layout -->
<div class="container">
  <div class="row">
    <div class="col-12 col-tablet-6 col-desktop-4">
      <div class="card card--hover">
        <div class="card__header">
          <h3 class="card__title">Dashboard Card</h3>
        </div>
        <div class="card__body">Content here</div>
      </div>
    </div>
  </div>
</div>

<!-- Dashboard Layout -->
<div class="dashboard-layout">
  <aside class="dashboard-sidebar sidebar sidebar--collapsed">
    <div class="sidebar__header">
      <a href="#" class="sidebar__brand">Brand</a>
    </div>
    <nav class="sidebar__menu">
      <a href="#" class="sidebar__menu-item sidebar__menu-item--active">
        <i class="sidebar__menu-item-icon">📊</i>
        <span class="sidebar__menu-item-text">Dashboard</span>
      </a>
    </nav>
  </aside>
  <header class="dashboard-header header">
    <div class="header__container">
      <div class="navbar">
        <div class="navbar__brand">Logo</div>
        <nav class="navbar__nav">
          <a href="#" class="nav-item__link nav-item__link--active">Home</a>
        </nav>
      </div>
    </div>
  </header>
  <main class="dashboard-main main-content">Main content</main>
</div>
```

**Button System:**
```html
<!-- Button Variants -->
<button class="btn btn-primary btn-lg">Primary Large</button>
<button class="btn btn-outline-secondary btn-animate-bounce">Outline with Animation</button>
<button class="btn btn-success btn-loading">Loading Button</button>

<!-- Button Groups -->
<div class="btn-group">
  <button class="btn btn-primary">First</button>
  <button class="btn btn-primary">Second</button>
  <button class="btn btn-primary">Third</button>
</div>

<!-- Floating Action Button -->
<button class="btn-fab">+</button>

<!-- Icon Buttons -->
<button class="btn btn-primary btn--icon-left">
  <i class="icon">📄</i>
  Save Document
</button>
```

**Form System:**
```html
<!-- Complete Form -->
<form class="form">
  <div class="form-row">
    <div class="form-group">
      <label class="form-label form-label--required">Full Name</label>
      <input type="text" class="form-control form-control-lg" placeholder="Enter full name">
      <div class="form-text">Please enter your complete name</div>
    </div>
    <div class="form-group">
      <label class="form-label">Email</label>
      <div class="input-group">
        <span class="input-group-text">@</span>
        <input type="email" class="form-control is-valid" placeholder="email@example.com">
      </div>
      <div class="valid-feedback">Email format is correct</div>
    </div>
  </div>
  
  <!-- Floating Label -->
  <div class="form-floating">
    <input type="text" class="form-control" id="floatingInput" placeholder="Name">
    <label for="floatingInput" class="form-label">Name</label>
  </div>
  
  <!-- Form Controls -->
  <div class="form-group">
    <div class="form-check">
      <input type="checkbox" class="form-check-input" id="terms">
      <label class="form-check-label" for="terms">Accept Terms</label>
    </div>
    <div class="form-switch">
      <input type="checkbox" class="form-check-input" id="notifications">
      <label class="form-check-label" for="notifications">Enable Notifications</label>
    </div>
  </div>
  
  <!-- File Upload -->
  <div class="form-group">
    <label class="form-label">Upload Document</label>
    <div class="form-file-dropzone">
      <input type="file" class="form-file-dropzone__input">
      <div class="form-file-dropzone__content">
        <div class="form-file-dropzone__icon">📁</div>
        <div class="form-file-dropzone__text">Drag files here or click to browse</div>
      </div>
    </div>
  </div>
  
  <div class="form-actions form-actions--end">
    <button type="button" class="btn btn-secondary">Cancel</button>
    <button type="submit" class="btn btn-primary">Submit Form</button>
  </div>
</form>
```

**Table System:**
```html
<!-- Advanced Table -->
<div class="table-toolbar">
  <div class="table-toolbar__left">
    <h3>User Management</h3>
  </div>
  <div class="table-toolbar__right">
    <button class="btn btn-primary btn-sm">Add User</button>
    <button class="btn btn-outline-secondary btn-sm">Export</button>
  </div>
</div>

<div class="table-filters">
  <div class="table-filters__item">
    <label>Status:</label>
    <select class="form-control">
      <option>All</option>
      <option>Active</option>
      <option>Inactive</option>
    </select>
  </div>
  <div class="table-filters__item">
    <label>Search:</label>
    <input type="text" class="form-control" placeholder="Search users...">
  </div>
</div>

<div class="table-responsive">
  <table class="table table-striped table-hover table-sortable table-animate">
    <thead class="table-head-dark">
      <tr>
        <th class="table-checkbox">
          <div class="form-check">
            <input type="checkbox" class="form-check-input">
          </div>
        </th>
        <th class="sort-asc">Name</th>
        <th>Email</th>
        <th>Status</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr class="row-selected">
        <td class="table-checkbox">
          <div class="form-check">
            <input type="checkbox" class="form-check-input" checked>
          </div>
        </td>
        <td>John Doe</td>
        <td>john@example.com</td>
        <td class="cell-success">Active</td>
        <td class="table-actions">
          <button class="btn btn-sm btn-primary">Edit</button>
          <button class="btn btn-sm btn-outline-danger">Delete</button>
        </td>
      </tr>
      <tr class="row-expandable">
        <td colspan="5">
          <div class="row-expanded-content">
            <p>Additional user details can be shown here...</p>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</div>

<div class="table-pagination">
  <div class="table-pagination__info">
    Showing 1-10 of 25 users
  </div>
  <div class="table-pagination__controls">
    <button class="btn btn-sm btn-outline-secondary" disabled>Previous</button>
    <button class="btn btn-sm btn-primary">1</button>
    <button class="btn btn-sm btn-outline-secondary">2</button>
    <button class="btn btn-sm btn-outline-secondary">3</button>
    <button class="btn btn-sm btn-outline-secondary">Next</button>
  </div>
</div>
```

### **How to Create New Components Using This Architecture**

#### **Step 1: Import the Modular System**
```sass
// CORRECT: Import the unified system (includes all modules)
@use '../_all' as *

// DEPRECATED: Don't import individual modules (causes conflicts)
// @use '../variables' as *
// @use '../responsive' as *
// @use '../direction' as *
// @use '../animations' as *
```

#### **Step 2: Use Responsive Spacing (Auto-scaling)**
The responsive system provides spacing that automatically adapts to screen size:

```sass
.my-component
  // These automatically scale: mobile (smaller) → desktop (larger)
  @include padding-md        // Mobile: 12px → Desktop: 32px
  @include margin-lg         // Mobile: 16px → Desktop: 48px
  @include gap-sm           // Mobile: 8px → Desktop: 16px
  
  // Manual responsive overrides if needed
  @include mobile-only
    @include padding-sm     // Force smaller padding on mobile
    
  @include desktop-up
    @include padding-xl     // Force larger padding on desktop
```

#### **Step 3: Use Theme Colors & Typography**
Access all theme variables through the variables system:

```sass
.my-component
  // Colors (automatically theme-aware: light/dark/high-contrast)
  background-color: $surface-primary
  color: $text-primary
  border: 1px solid $border-primary
  
  // Status colors
  &.success
    background-color: $status-success-bg
    color: $status-success
    
  // Typography (responsive font sizes)
  font-family: $font-family-primary
  font-size: $font-size-base        // Automatically responsive
  font-weight: $font-weight-medium
  line-height: $line-height-normal
  
  // Interactive states
  &:hover
    background-color: $hover-primary
    color: $text-on-primary
```

#### **Step 4: Add Direction Support (RTL/LTR)**
Use direction-aware mixins for international support:

```sass
.my-component
  @include text-align-start      // Left in LTR, Right in RTL
  @include margin-start($spacing-md)  // margin-left in LTR, margin-right in RTL
  @include padding-end($spacing-sm)   // padding-right in LTR, padding-left in RTL
  
  .icon
    @include text-align-end      // Right in LTR, Left in RTL
    
  // Manual direction handling if needed
  [dir="ltr"] &
    margin-left: $spacing-lg
    
  [dir="rtl"] &
    margin-right: $spacing-lg
```

#### **Step 5: Use Responsive Breakpoints**
Apply responsive behavior with semantic mixins:

```sass
.my-component
  // Mobile-first base styles
  display: block
  @include padding-sm
  
  // Tablet and up
  @include tablet-up
    display: flex
    @include padding-md
    
  // Laptop and up  
  @include laptop-up
    @include padding-lg
    max-width: 800px
    
  // Desktop only
  @include desktop-only
    max-width: 1000px
    
  // Mobile only overrides
  @include mobile-only
    display: block !important
    @include padding-xs
```

#### **Step 6: Apply Consistent Styling Patterns**
Use established patterns from the system:

```sass
.my-component
  // Card-like appearance
  background: $surface-primary
  border-radius: $border-radius-md
  box-shadow: $shadow-sm
  @include padding-lg
  transition: $transition-normal
  
  &:hover
    box-shadow: $shadow-md
    transform: translateY(-2px)
    
  // Input-like appearance
  &.input-style
    border: 1px solid $border-primary
    border-radius: $border-radius-sm
    @include padding-sm
    
    &:focus
      border-color: $border-focus
      box-shadow: 0 0 0 2px rgba($color-primary, 0.2)
      
  // Button-like appearance
  &.button-style
    background: $btn-primary-bg
    color: $btn-primary-text
    border: none
    border-radius: $border-radius-sm
    @include padding-sm
    font-weight: $font-weight-medium
    cursor: pointer
    transition: $transition-fast
    
    &:hover
      background: $btn-primary-hover
      transform: translateY(-1px)
```

#### **Complete Component Example**

```sass
// my-custom-component.sass
@use '../_all' as *

.my-custom-component
  // Base styles using theme system
  background: $surface-primary
  color: $text-primary
  border: 1px solid $border-primary
  border-radius: $border-radius-md
  box-shadow: $shadow-sm
  
  // Responsive spacing (auto-adapts to screen size)
  @include padding-md    // Mobile: 12px → Desktop: 32px
  @include margin-lg     // Mobile: 16px → Desktop: 48px
  
  // Typography
  font-family: $font-family-primary
  font-size: $font-size-base
  font-weight: $font-weight-normal
  line-height: $line-height-normal
  
  // Direction support
  @include text-align-start
  
  // Responsive behavior
  @include mobile-only
    @include padding-sm
    font-size: $font-size-sm
    
  @include tablet-up
    display: flex
    align-items: center
    @include gap-md
    
  @include desktop-up
    @include padding-xl
    max-width: 1200px
    
  // Component variants
  &--large
    @include padding-xl
    font-size: $font-size-lg
    
    @include mobile-only
      @include padding-lg
      font-size: $font-size-base
      
  &--success
    background: $status-success-bg
    color: $status-success
    border-color: $color-success
    
  &--error
    background: $status-error-bg
    color: $status-error
    border-color: $color-error
    
  // Interactive states
  &:hover
    background: $hover-primary
    box-shadow: $shadow-md
    transform: translateY(-2px)
    
  &:focus
    outline: 2px solid $focus-ring
    outline-offset: 2px
    
  // Child elements
  &__header
    @include margin-bottom-md
    @include text-align-start
    font-size: $font-size-lg
    font-weight: $font-weight-semibold
    color: $text-primary
    
  &__content
    @include margin-y-sm
    color: $text-secondary
    
  &__footer
    @include margin-top-lg
    @include padding-top-sm
    border-top: 1px solid $border-secondary
    @include text-align-end
    
    @include mobile-only
      @include text-align-center
      
  &__actions
    display: flex
    @include gap-sm
    
    @include mobile-only
      flex-direction: column
      @include gap-xs
```

### **Key Benefits of This Architecture**

1. **Automatic Responsive Scaling**: Spacing and fonts adapt to screen size automatically
2. **Theme Awareness**: All colors work with light/dark/high-contrast themes
3. **Direction Support**: Components work in RTL and LTR languages
4. **Consistent Patterns**: Reusable mixins ensure consistency
5. **Maintainable**: Changes to core system propagate to all components
6. **Performance**: CSS custom properties enable efficient theme switching

### **Best Practices for Component Development**

1. **Always import the modular system**: `@use '../_all' as *`
2. **Use responsive mixins**: `@include padding-md` instead of fixed values
3. **Leverage theme variables**: `$surface-primary` instead of hardcoded colors  
4. **Add direction support**: Use `@include text-align-start` for international apps
5. **Follow BEM methodology**: `.component__element--modifier` naming
6. **Include responsive breakpoints**: Test on mobile, tablet, desktop
7. **Use semantic color names**: `$status-success` instead of `$color-green`
8. **Apply consistent patterns**: Follow established card/button/input patterns

This modular architecture ensures all components are consistent, maintainable, accessible, and perform well across all devices and themes.

### **Complete SASS File Reference Guide**

#### **1. _variables.sass - Central Variable System**
This file contains SASS variables that reference CSS custom properties from other files:

**Key Variable Categories:**
```sass
// Typography (from _theme.sass)
$font-family-primary, $font-size-base, $font-weight-medium
$line-height-normal, $line-height-tight

// Colors (from _theme.sass) 
$color-primary, $color-secondary, $color-success, $color-error
$text-primary, $text-secondary, $bg-primary, $surface-primary
$border-primary, $border-focus, $btn-primary-bg

// Spacing (from _responsive.sass - auto-scales)
$spacing-xs, $spacing-sm, $spacing-md, $spacing-lg, $spacing-xl, $spacing-xxl

// Shadows & Borders (from _theme.sass)
$shadow-sm, $shadow-md, $shadow-lg, $border-radius-sm, $border-radius-md

// Directional Border Radius (from _direction.sass)
$border-start-start-radius, $border-start-end-radius
$border-end-start-radius, $border-end-end-radius

// Transitions (from _theme.sass)
$transition-fast, $transition-normal, $transition-slow

// Layout (from _responsive.sass)
$nav-height, $sidebar-width, $container-padding

// Button Variables (for components/button.sass)
$btn-padding-x, $btn-padding-y, $btn-font-size, $btn-line-height
$btn-border-width, $btn-border-radius, $btn-transition

// Form Variables (for components/form.sass)
$form-control-padding-x, $form-control-padding-y, $form-control-font-size
$form-control-line-height, $form-control-border-width, $form-control-border-radius

// Table Variables (for components/table.sass)
$table-cell-padding-x, $table-cell-padding-y, $table-border-width
$table-striped-bg, $table-hover-bg, $table-active-bg
```

#### **2. _responsive.sass - Breakpoint & Spacing System**
Provides responsive mixins and CSS custom properties that scale automatically:

**Breakpoint Mixins:**
```sass
@include mobile-only     // max-width: 575.98px
@include tablet-up       // min-width: 576px
@include laptop-up       // min-width: 768px
@include desktop-up      // min-width: 992px
@include large-up        // min-width: 1200px
@include ultra-wide-up   // min-width: 1920px
```

**Responsive Spacing Mixins (Auto-scaling):**
```sass
@include padding-xs      // Mobile: 4px → Desktop: 8px
@include padding-sm      // Mobile: 8px → Desktop: 16px
@include padding-md      // Mobile: 12px → Desktop: 32px
@include padding-lg      // Mobile: 16px → Desktop: 48px
@include padding-xl      // Mobile: 24px → Desktop: 64px
@include padding-xxl     // Mobile: 32px → Desktop: 96px

@include margin-xs, @include margin-sm, @include margin-md
@include margin-lg, @include margin-xl, @include margin-xxl
@include gap-xs, @include gap-sm, @include gap-md, @include gap-lg
```

**Directional Spacing Mixins:**
```sass
@include padding-x-md    // Horizontal padding
@include padding-y-lg    // Vertical padding
@include margin-top-sm   // Specific side margins
@include margin-bottom-md, @include margin-left-lg, @include margin-right-xl
```

**CSS Custom Properties (Automatically Responsive):**
```css
/* These values change automatically at breakpoints */
--spacing-xs: 4px;     /* Mobile */ → 8px   /* Desktop */
--spacing-sm: 8px;     /* Mobile */ → 16px  /* Desktop */
--spacing-md: 12px;    /* Mobile */ → 32px  /* Desktop */  
--spacing-lg: 16px;    /* Mobile */ → 48px  /* Desktop */
--spacing-xl: 24px;    /* Mobile */ → 64px  /* Desktop */
--spacing-xxl: 32px;   /* Mobile */ → 96px  /* Desktop */

/* Container and layout variables */
--container-padding: 1rem;
--nav-height: 64px;
--sidebar-width: 280px;
```

#### **3. _direction.sass - RTL/LTR Support**
Provides direction-aware mixins for international applications:

**Direction-Aware Mixins:**
```sass
@include text-align-start       // left in LTR, right in RTL
@include text-align-end         // right in LTR, left in RTL
@include text-align-center      // center in both directions
@include float-start            // float left in LTR, right in RTL
@include float-end              // float right in LTR, left in RTL

// Spacing mixins
@include margin-start($value)   // margin-left in LTR, margin-right in RTL
@include margin-end($value)     // margin-right in LTR, margin-left in RTL
@include padding-start($value)  // padding-left in LTR, padding-right in RTL
@include padding-end($value)    // padding-right in LTR, padding-left in RTL

// Border radius mixins (NEW)
@include border-start-start-radius($value) // top-left in LTR, top-right in RTL
@include border-start-end-radius($value)   // top-right in LTR, top-left in RTL
@include border-end-start-radius($value)   // bottom-left in LTR, bottom-right in RTL
@include border-end-end-radius($value)     // bottom-right in LTR, bottom-left in RTL

// Visual helpers
@include flip-rtl               // Horizontally flip element in RTL
@include translate-start($value) // translateX positive/negative based on direction
```

**CSS Custom Properties:**
```css
--dir-start: left;              /* Changes to 'right' in RTL */
--dir-end: right;               /* Changes to 'left' in RTL */
--text-align-start: left;       /* Changes to 'right' in RTL */
--text-align-end: right;        /* Changes to 'left' in RTL */
--float-start: left;            /* Changes to 'right' in RTL */
--float-end: right;             /* Changes to 'left' in RTL */

/* Border radius variables */
--border-start-start-radius: 0; /* Adjusts based on direction */
--border-start-end-radius: 0;
--border-end-start-radius: 0;
--border-end-end-radius: 0;
```

#### **4. _theme.sass - Color & Typography System**
Contains complete Material Design 3.0 theme with CSS custom properties:

**Color System (Theme-aware):**
```css
/* Primary colors */
--color-primary: #9c27b0;
--color-primary-light: #e1bee7;
--color-primary-dark: #7b1fa2;

/* Secondary colors */
--color-secondary: #6c757d;
--color-secondary-light: #adb5bd;
--color-secondary-dark: #495057;

/* Semantic colors */
--color-success: #4caf50;
--color-warning: #ff9800;
--color-error: #f44336;
--color-info: #2196f3;

/* Surface colors */
--surface-primary: #ffffff;
--surface-secondary: #f5f5f5;
--surface-tertiary: #e9ecef;
--bg-primary: #ffffff;
--bg-secondary: #f8f9fa;
--text-primary: #212121;
--text-secondary: #6c757d;
--text-muted: #adb5bd;

/* Interactive states */
--hover-primary: rgba(156, 39, 176, 0.08);
--active-primary: rgba(156, 39, 176, 0.12);
--focus-ring: rgba(156, 39, 176, 0.25);

/* Borders */
--border-primary: #dee2e6;
--border-secondary: #e9ecef;

/* Shadows */
--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.15);
--shadow-lg: 0 8px 25px rgba(0, 0, 0, 0.2);

/* Transitions */
--transition-fast: 150ms ease;
--transition-normal: 300ms ease;
--transition-slow: 500ms ease;
```

**Responsive Typography:**
```css
/* Font sizes scale with viewport using clamp() */
--font-size-xs: clamp(0.75rem, 1vw, 0.875rem);
--font-size-sm: clamp(0.875rem, 1.1vw, 1rem);
--font-size-base: clamp(1rem, 1.3vw, 1.125rem);
--font-size-lg: clamp(1.125rem, 1.5vw, 1.25rem);
--font-size-xl: clamp(1.25rem, 1.8vw, 1.5rem);
--font-size-xxl: clamp(1.5rem, 2.2vw, 2rem);

/* Font families */
--font-family-primary: 'Roboto', system-ui, -apple-system, sans-serif;
--font-family-secondary: 'Roboto Slab', Georgia, serif;
--font-family-mono: 'Roboto Mono', 'Consolas', monospace;

/* Font weights */
--font-weight-light: 300;
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;

/* Line heights */
--line-height-tight: 1.25;
--line-height-normal: 1.5;
--line-height-loose: 1.75;
```

#### **5. styles.sass - Utility Classes**
Contains comprehensive utility classes using the modular system:

**Common Utility Patterns:**
```sass
// Typography utilities
.text-sm, .text-base, .text-lg
.font-normal, .font-medium, .font-bold

// Spacing utilities (responsive)
.p-sm, .p-md, .p-lg     // Padding that auto-scales
.m-sm, .m-md, .m-lg     // Margin that auto-scales
.gap-sm, .gap-md        // Gap that auto-scales

// Layout utilities
.flex, .flex-center, .flex-between
.grid, .grid-cols-2, .grid-responsive

// Color utilities (theme-aware)
.bg-primary, .bg-success, .text-primary, .text-error
.border-primary, .shadow-sm, .shadow-md
```

### **Development Workflow for New Components**

#### **Step-by-Step Component Creation:**

1. **Create Component File:**
```sass
// my-new-component.sass
@use '../_all' as *
```

2. **Base Component Structure:**
```sass
.my-component
  // Use theme colors
  background: $surface-primary
  color: $text-primary
  border: 1px solid $border-primary
  
  // Use responsive spacing (auto-scales)
  @include padding-md
  @include margin-lg
  
  // Use theme typography
  font-family: $font-family-primary
  font-size: $font-size-base
  
  // Add direction support
  @include text-align-start
```

3. **Add Responsive Behavior:**
```sass
  // Mobile optimizations
  @include mobile-only
    @include padding-sm
    font-size: $font-size-sm
    
  // Desktop enhancements  
  @include desktop-up
    @include padding-xl
    display: flex
    @include gap-lg
```

4. **Include Interactive States:**
```sass
  // Hover effects
  &:hover
    background: $hover-primary
    box-shadow: $shadow-md
    transform: translateY(-2px)
    
  // Focus accessibility
  &:focus
    outline: 2px solid $focus-ring
    outline-offset: 2px
```

5. **Test Across Themes & Directions:**
- Light/Dark/High-contrast themes
- LTR/RTL directions  
- Mobile/Tablet/Desktop breakpoints
- All interactive states

This systematic approach ensures consistent, maintainable, and accessible components that work seamlessly across all devices, themes, and languages.

## Translation & Internationalization Standards

### **🌍 Translation Implementation Guidelines**

#### **For Language Translation - ALWAYS Use `translateKey()` Method**
```typescript
// ✅ CORRECT: Use translateKey() method from ApplicationComponent base class
export class MyComponent extends ApplicationPage {
  getMessage(): string {
    return this.translateKey('COMMON.WELCOME_MESSAGE', { name: 'John' });
  }
}
```

```html
<!-- ✅ CORRECT: Use translateKey() method in templates -->
<h1>{{ translateKey('HOME.HERO.TITLE') }}</h1>
<p>{{ translateKey('HOME.HERO.DESCRIPTION', { count: itemCount }) }}</p>

<!-- ❌ INCORRECT: Don't use translate pipe directly -->
<!-- <h1>{{ 'HOME.HERO.TITLE' | translate }}</h1> -->
```

#### **Translation Key Structure & Organization**
All translation keys must be added to `src/assets/i18n/en.json` (and other language files):

```json
{
  "HOME": {
    "HERO": {
      "TITLE": "Welcome to Our Platform",
      "SUBTITLE": "Build Something Amazing",
      "DESCRIPTION": "Transform your ideas into reality with our cutting-edge solutions"
    },
    "SERVICES": {
      "TITLE": "Our Services",
      "SUBTITLE": "What we offer to help you succeed"
    }
  },
  "NAVBAR": {
    "HOME": "Home",
    "ABOUT": "About",
    "SERVICES": "Services",
    "CONTACT": "Contact"
  }
}
```

#### **Translation Key Naming Conventions**
- **UPPERCASE_SNAKE_CASE**: All translation keys use uppercase with underscores
- **Hierarchical Structure**: Group related keys logically (`HOME.HERO.TITLE`)
- **Descriptive Names**: Keys should clearly indicate content (`FORM.VALIDATION.EMAIL_REQUIRED`)
- **Parameterized Keys**: Support dynamic content with `{{ paramName }}`

#### **Translation Best Practices**
1. **Always add translation keys to JSON files** before using in components
2. **Use `translateKey()`** method instead of translate pipe for consistency
3. **Support parameters** for dynamic content: `translateKey('MESSAGE', { name: 'John' })`
4. **Group keys logically** by feature/component (HOME, NAVBAR, FORMS, etc.)
5. **Provide fallback text** for missing translations in ApplicationComponent base class
6. **Test all languages** to ensure proper display and formatting

## Development Standards & Conventions

### Angular & TypeScript Standards

#### Naming Conventions
- **Components**: PascalCase with Component suffix (`UserListComponent`)
- **Services**: PascalCase with Service suffix (`AuthService`)
- **Interfaces**: PascalCase with descriptive names (`User`, `ApiResponse`)
- **Enums**: PascalCase with descriptive names (`UserType`, `Permission`)
- **Constants**: UPPER_SNAKE_CASE (`API_TIMEOUT`, `DEFAULT_LANGUAGE`)
- **Variables/Functions**: camelCase (`userName`, `getUserData()`)
- **Files**: kebab-case (`user-list.component.ts`, `auth.service.ts`)

#### TypeScript Standards
```typescript
// Use explicit return types for functions
getUserById(id: number): Observable<User> {
  return this.http.get<User>(`/users/${id}`);
}

// Use readonly for immutable properties
interface User {
  readonly id: number;
  name: string;
  email: string;
}

// Use proper type unions instead of any
type Status = 'active' | 'inactive' | 'pending';

// Use generics for reusable types
interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}
```

#### Angular Component Standards
```typescript
@Component({
  selector: 'app-user-list',           // Use app- prefix
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.sass',  // ⭐ ALWAYS use .sass extension
  standalone: true,
  imports: [CommonModule, MaterialModule],
  changeDetection: ChangeDetectionStrategy.OnPush  // Use OnPush when possible
})
export class UserListComponent extends ApplicationPage implements OnInit {
  // Use readonly for ViewChild/ContentChild
  @ViewChild('table', { static: true }) readonly table!: ElementRef;
  
  // Group related properties
  users: User[] = [];
  selectedUser: User | null = null;
  
  // Use descriptive method names
  override onViewInit(): void {
    this.loadUsers();
  }
  
  private loadUsers(): void {
    this.request(this.userService.getUsers(), {
      showToast: true,
      onSuccess: (data) => {
        this.users = data;
        this.setPageState('loaded');
      },
      onError: () => {
        this.setPageState('error');
      }
    });
  }
}
```

### HTML Template Standards

#### Template Structure
```html
<!-- Use proper semantic HTML -->
<main class="page-content">
  <header class="page-header">
    <h1>{{ 'USERS.TITLE' | translate }}</h1>
  </header>
  
  <section class="content-section">
    <!-- Use Angular Material components -->
    <mat-table [dataSource]="users" class="user-table">
      <!-- Table content -->
    </mat-table>
  </section>
</main>

<!-- Use trackBy for performance -->
<div *ngFor="let user of users; trackBy: trackByUserId">
  {{ user.name }}
</div>

<!-- Use proper accessibility attributes -->
<button 
  mat-raised-button 
  [attr.aria-label]="'USERS.DELETE_BUTTON' | translate"
  (click)="deleteUser(user.id)">
  {{ 'COMMON.DELETE' | translate }}
</button>
```

#### Template Conventions
- **Translation keys**: Always use translation pipes (`{{ 'KEY' | translate }}`)
- **Accessibility**: Include `aria-label`, `aria-describedby`, `role` attributes
- **Performance**: Use `trackBy` functions for `*ngFor`
- **Semantic HTML**: Use proper HTML5 semantic elements
- **CSS Classes**: Use BEM methodology (`block__element--modifier`)

### Modern SASS Standards (CRITICAL)

#### **MANDATORY Component SASS Structure**
```sass
// user-list.component.sass
// ⭐ ALWAYS use this single import (includes all modules)
@use '../../../styles/_all' as *

.user-list
  // Use theme colors (auto light/dark switching)
  background: $surface-primary
  color: $text-primary
  
  // Use responsive spacing (auto-scales with screen size)
  @include padding-md                   // Mobile: 12px → Desktop: 32px
  @include margin-lg                    // Mobile: 16px → Desktop: 48px
  
  // Use theme typography
  font-family: $font-family-primary
  font-size: $font-size-base
  
  &__header
    display: flex
    justify-content: space-between
    align-items: center
    @include margin-bottom-lg
    @include padding-bottom-sm
    border-bottom: 1px solid $border-primary
    
    // Direction support for international apps
    @include text-align-start
    
  &__title
    color: $text-primary
    font-size: $font-size-xl             // Responsive font size
    font-weight: $font-weight-semibold
    
  &__table
    background: $surface-primary
    border: 1px solid $border-primary
    border-radius: $border-radius-md
    box-shadow: $shadow-sm
    
  &__actions
    display: flex
    @include gap-sm                      // Responsive gap
    
    // Mobile responsive
    @include mobile-only
      flex-direction: column
      @include gap-xs
    
  // Interactive states
  &:hover
    box-shadow: $shadow-md
    
  // Responsive behavior
  @include mobile-only
    @include padding-sm
    
  @include desktop-up
    @include padding-xl
    max-width: 1200px
    
  // Variants
  &--compact
    @include padding-sm
    
  &--highlighted
    border: 2px solid $color-primary
    background: rgba($color-primary, 0.05)
```

#### **Key SASS Architecture Principles**

1. **Single Import Pattern**: Always use `@use '../_all' as *`
2. **Theme Variables**: Use `$surface-primary`, `$text-primary` instead of hardcoded colors
3. **Responsive Mixins**: Use `@include padding-md` instead of fixed pixel values
4. **Direction Support**: Use `@include text-align-start` for RTL/LTR compatibility
5. **BEM Methodology**: Follow `.block__element--modifier` naming
6. **Auto-scaling**: Let the system handle responsive behavior automatically

### ESLint Standards

#### ESLint Configuration
```json
{
  "extends": [
    "@angular-eslint/recommended",
    "@angular-eslint/template/process-inline-templates"
  ],
  "rules": {
    "@typescript-eslint/no-unused-vars": "error",
    "@typescript-eslint/explicit-return-type": "warn",
    "@angular-eslint/component-class-suffix": "error",
    "@angular-eslint/directive-class-suffix": "error",
    "@angular-eslint/no-empty-lifecycle-method": "error",
    "@angular-eslint/prefer-on-push-component-change-detection": "warn",
    "@angular-eslint/use-lifecycle-interface": "error"
  }
}
```

### Translation Standards

#### Translation Key Structure
```json
{
  "COMMON": {
    "SAVE": "Save",
    "CANCEL": "Cancel",
    "DELETE": "Delete",
    "EDIT": "Edit",
    "SEARCH": "Search",
    "LOADING": "Loading...",
    "NO_DATA": "No data available",
    "ERROR": "An error occurred",
    "SUCCESS": "Operation completed successfully"
  },
  "VALIDATION": {
    "REQUIRED": "This field is required",
    "EMAIL_INVALID": "Please enter a valid email",
    "PASSWORD_MIN_LENGTH": "Password must be at least 8 characters",
    "PASSWORDS_DONT_MATCH": "Passwords do not match"
  },
  "USERS": {
    "TITLE": "User Management",
    "CREATE_USER": "Create User",
    "EDIT_USER": "Edit User",
    "DELETE_CONFIRM": "Are you sure you want to delete this user?",
    "FIELDS": {
      "NAME": "Name",
      "EMAIL": "Email",
      "ROLE": "Role",
      "STATUS": "Status"
    }
  }
}
```

### Project Architecture Conventions
- **Always extend base classes**: Use `ApplicationPage` for pages, `ApplicationDialog` for dialogs, `ApplicationService` for services
- **Use the `request()` method**: Built-in API calling with automatic error handling, loading states, and form validation
- **Leverage page state**: Use `setPageState()` for loading/error states instead of manual state management
- **Follow barrel exports**: Import from `index.ts` files (e.g., `from './shared/base'`)
- **Consider permission system**: Use `appAuthorize` directive for access control
- **MANDATORY SASS architecture**: Always use `@use '../_all' as *` and follow modular SASS patterns
- **Translation keys**: All user-facing text must use translation keys
- **Error handling**: Use centralized error handling via base classes
- **Form validation**: Use reactive forms with custom validators
- **State management**: Use built-in page state for loading/error states
- **Responsive design**: Use auto-scaling mixins (`@include padding-md`) instead of fixed values
- **Theme integration**: Use theme variables (`$surface-primary`) for automatic light/dark mode support
- **Direction support**: Use direction mixins (`@include text-align-start`) for RTL/LTR compatibility

### Code Quality Standards
- **No `any` types**: Use proper TypeScript types
- **Explicit return types**: All methods should have explicit return types
- **Consistent formatting**: Use Prettier with Angular HTML parser
- **Accessibility**: Include ARIA attributes and semantic HTML
- **Performance**: Use OnPush change detection where possible
- **Testing**: Write unit tests for all components and services
- **Documentation**: Include JSDoc comments for public methods

When working on this project, always follow these standards and conventions to ensure code quality, maintainability, and consistency across the application.

## Advanced Features & Components

### Shared Components Architecture
Pre-built reusable components in `src/app/shared/components/`:

- **PageWrapper**: Standard page layout with consistent spacing and structure
- **DialogWrapper**: Standardized dialog container with consistent styling
- **DynamicTable**: Advanced data table with sorting, filtering, pagination, and actions
- **Toaster**: Custom toast notification system with multiple variants

### Error Handling System
Comprehensive error management in `src/app/shared/handlers/`:

- **GlobalErrorHandler**: Application-wide error catching and logging
- **ErrorInterceptor**: HTTP error standardization and user-friendly messaging
- **Error Service**: Centralized error processing and logging utilities

### Storage System Architecture
Flexible storage abstraction in `src/app/storage/`:

- **StoragePublisher**: Abstract interface for storage implementations
- **LocalStorage Provider**: Browser localStorage implementation
- **StorageService**: Centralized storage management with type safety
- **Pluggable Design**: Easy to extend with sessionStorage, IndexedDB, or remote storage

### Real-Time Features (Planned)
Based on README notes, the project supports:

- **WebSocket Integration**: Real-time notifications via STOMP protocol
- **Notification Service**: Live updates for user notifications
- **Multi-tenant Support**: Tenant-specific notification channels

### Form System (Advanced Features)
From README requirements, the project supports:

- **Dynamic Form Builder**: Drag-and-drop form creation with field palette
- **Multi-step Forms**: Wizard-style forms with navigation
- **Conditional Logic**: Show/hide fields based on other field values
- **Field Types**: 20+ field types including rich text, file upload, date ranges
- **Layout Engine**: Flexible grid and section-based layouts
- **API Integration**: Dynamic dropdowns with external data sources

### Table System (Advanced Features)
Advanced data table capabilities:

- **Dynamic Columns**: Runtime column configuration and reordering
- **Multiple Selection**: Bulk actions with checkbox selection
- **Inline Editing**: Direct cell editing with validation
- **Expandable Rows**: Nested data display and child tables
- **Export Features**: Excel, CSV, PDF export functionality
- **Custom Cell Renderers**: Progress bars, images, tags, and custom templates

### Development Patterns

#### Component Creation Pattern
```typescript
// Always extend appropriate base class
export class MyPageComponent extends ApplicationPage {
  
  override onViewInit(): void {
    this.loadData();
  }
  
  private loadData(): void {
    this.request(this.dataService.getData(), {
      showToast: true,
      onSuccess: (data) => {
        this.data = data;
        this.setPageState('loaded');
      },
      onError: () => {
        this.setPageState('error');
      }
    });
  }
}
```

#### Service Creation Pattern
```typescript
export class MyService extends ApplicationService {
  
  getData(): Observable<ApiSuccessResponse<MyData[]>> {
    return this.http.get<ApiSuccessResponse<MyData[]>>(Endpoints.MY_DATA);
  }
  
  createItem(item: MyData): Observable<ApiSuccessResponse<MyData>> {
    return this.http.post<ApiSuccessResponse<MyData>>(Endpoints.MY_DATA, item);
  }
}
```

#### Model Creation Pattern
```typescript
export interface MyData extends ApplicationModel {
  name: string;
  email: string;
  status: 'active' | 'inactive';
  createdAt: string;
}
```

### Project Initialization Checklist

When setting up a new project based on this template:

1. **Environment Setup**:
   - Update `src/environments/environment.ts` with production API URLs
   - Update `src/environments/environment.development.ts` with dev API URLs
   - Set encryption keys for secure data handling

2. **API Configuration**:
   - Add new endpoints to `src/app/core/enums/endpoint.enum.ts`
   - Configure base URL in environment files
   - Set up authentication token management

3. **Permissions & Authorization**:
   - Define permissions in `src/app/auth/enums/permission.enum.ts`
   - Configure user types in `src/app/auth/enums/user-type.enum.ts`
   - Implement authorization logic with `appAuthorize` directive

4. **Internationalization**:
   - Add translation keys to `src/assets/i18n/en.json`
   - Add additional language files as needed
   - Configure default language in `app.config.ts`

5. **Styling & Theming**:
   - Customize Material theme in `src/styles/theme.sass`
   - Update brand colors in `src/styles/variables.sass`
   - Add component-specific styles in `src/styles/components/`

6. **Routing & Navigation**:
   - Configure routes in `src/app/app.routes.ts`
   - Set up lazy-loaded modules for large applications
   - Implement route guards for protected areas

7. **Testing Setup**:
   - Configure test environment in `karma.conf.js`
   - Set up component tests extending base classes
   - Implement service tests with HTTP mocking

This template provides a production-ready foundation for enterprise Angular applications with advanced features like dynamic forms, real-time notifications, comprehensive permission systems, flexible data management, and a complete animation system.

## Comprehensive Animation System - User Pattern Implementation

### Animation Architecture Following User's Specifications
The project implements a sophisticated animation system following the user's requested patterns:

- **animation-name** (base animations): `slideup`, `slidedown`, `slideleft`, `slideright`, `fadein`, `fadeout`, `zoomin`, `zoomout`, etc.
- **animation-name-hover** (hover triggers): `slideup-hover`, `pulse-hover`, `bounce-hover`, etc.
- **animation-name-scroll** (scroll triggers): `slideup-scroll`, `fadein-scroll` with CSS `animation-timeline: view()`
- **animate-load animation-name-load** (load triggers): `animate-load slideup-load`, `animate-load fadein-load`
- **animate-view animation-name-view** (view triggers): `animate-view slideup-view`, `animate-view scalefadein-view`

#### Core Animation Files
- `src/styles/animations.sass` - Complete animation system with user's pattern implementation
- `src/assets/js/script.js` - Advanced JavaScript animation controller with intersection observer
- Integrated into: `layout.sass`, `button.sass`, `form.sass`, `table.sass`

#### Available Animation Names

**1. Basic Slide Animations**
```html
<!-- Base animations -->
<div class="slideup">Content</div>
<div class="slidedown">Content</div>
<div class="slideleft">Content</div>
<div class="slideright">Content</div>

<!-- Hover triggers -->
<div class="slideup-hover">Hover me</div>
<div class="bounce-hover">Bounce on hover</div>

<!-- Scroll triggers (CSS animation-timeline) -->
<div class="slideup-scroll">Animates while scrolling</div>
<div class="fadein-scroll">Fades while scrolling</div>
```

**2. Load & View Triggers**
```html
<!-- Load animations (trigger on page load) -->
<div class="animate-load slideup-load">Animates on load</div>
<div class="animate-load scalefadein-load">Scale fade on load</div>

<!-- View animations (intersection observer) -->
<div class="animate-view slideup-view">Animates when in view</div>
<div class="animate-view rotatefadein-view">Rotate fade when in view</div>
```

**3. Advanced Combinations**
```html
<!-- Slide with fade -->
<div class="slidefadein-up">Slide up with fade</div>
<div class="slidefadein-left">Slide left with fade</div>

<!-- Scale with fade -->
<div class="scalefadein">Scale with fade in</div>

<!-- Attention animations -->
<div class="pulse">Pulse animation</div>
<div class="bounce">Bounce animation</div>
<div class="shake">Shake animation</div>
<div class="heartbeat">Heartbeat animation</div>
```

#### Animation Utility Classes

**Duration Control**
```sass
.animate-duration-fast      // 150ms
.animate-duration-normal    // 300ms  
.animate-duration-slow      // 500ms
.animate-duration-slower    // 700ms
.animate-duration-slowest   // 1000ms
```

**Timing Functions**
```sass
.animate-timing-linear, .animate-timing-ease-in
.animate-timing-ease-out, .animate-timing-ease-in-out
.animate-timing-bounce, .animate-timing-elastic
```

**Iteration & Direction**
```sass
.animate-iteration-1, .animate-iteration-infinite
.animate-direction-normal, .animate-direction-reverse
.animate-direction-alternate, .animate-fill-both
```

#### JavaScript Animation Triggers

**Scroll-Based Animations**
```html
<!-- Animate when scrolled into view -->
<div class="animate-on-scroll">Content</div>

<!-- With custom animation -->
<div class="animate-on-view" data-animation="animate-slide-in-left">Content</div>
```

**Staggered Animations**
```html
<div class="animate-stagger">
  <div data-stagger>Item 1</div>
  <div data-stagger>Item 2</div>
  <div data-stagger>Item 3</div>
</div>
```

**Manual Triggers**
```html
<button data-animate-trigger=".my-elements" 
        data-animation-class="animate-bounce-in">
  Animate Elements
</button>
```

**Load Animations**
```html
<div class="animate-on-load animate-fade-in">
  Animates on page load
</div>
```

#### JavaScript Animation System

**Automatic Initialization**
The animation system automatically handles:
- **Load animations**: Elements with `animate-load animation-name-load` pattern
- **View animations**: Elements with `animate-view animation-name-view` using intersection observer
- **Scroll animations**: Elements with `animation-name-scroll` using CSS `animation-timeline: view()`
- **Hover animations**: Elements with `animation-name-hover` for hover triggers
- **Staggered animations**: Elements within `.animate-stagger` containers

**Manual Animation Control**
```javascript
// Trigger animation manually
animationSystem.triggerAnimation('.my-elements', 'slideup');

// Add custom animation with options
animationSystem.addAnimation(element, 'fadeIn', {
  duration: '500ms',
  timing: 'ease-out',
  delay: '100ms'
});

// Control animation playback
animationSystem.pauseAnimations();   // Pause all animations
animationSystem.resumeAnimations();  // Resume all animations
animationSystem.resetAnimations();   // Reset all animations

// Global utility functions
window.animateElement('.selector', 'bounce');
window.pauseAnimations();
window.resumeAnimations();
window.resetAnimations();
```

**Animation System Features**
- **Intersection Observer**: Efficient scroll-based animations
- **CSS Animation Timeline**: Modern scroll-linked animations where supported
- **Fallback Support**: Legacy browser compatibility
- **Staggered Delays**: Automatic timing for multiple elements
- **Performance Optimized**: Hardware acceleration and reduced motion support

#### Performance & Accessibility

**Hardware Acceleration**
```sass
.animate-performance
  will-change: transform
  transform: translateZ(0)
  backface-visibility: hidden
```

**Reduced Motion Support**
```sass
@media (prefers-reduced-motion: reduce)
  *
    animation-duration: 0.01ms !important
    transition-duration: 0.01ms !important
```

**Mobile Performance**
```sass
@include mobile-only
  .animate-mobile-disabled
    animation: none !important
    transition: none !important
```

#### Component Animation Integration

**Layout Component Animations**
```html
<!-- Page layout with entrance animation -->
<div class="page-layout animate-page-load">
  <!-- Header with staggered navigation -->
  <header class="header animate-header">
    <div class="header__brand animate-brand">Logo</div>
    <nav class="header__nav animate-nav">
      <a>Home</a>
      <a>About</a>
      <a>Contact</a>
    </nav>
    <div class="header__actions animate-actions">
      <button>Login</button>
    </div>
  </header>
  
  <!-- Content with slide animation -->
  <main class="content-wrapper animate-slide">
    <div class="page-container animate-stagger">
      <section>Section 1</section>
      <section>Section 2</section>
    </div>
  </main>
</div>
```

**Button Animations**
```html
<!-- Button with entrance animation -->
<button class="btn btn-primary btn-animate-load">Load Button</button>

<!-- Button group with stagger -->
<div class="btn-group animate-stagger">
  <button class="btn btn-animate-bounce">Bounce</button>
  <button class="btn btn-animate-pulse">Pulse</button>
  <button class="btn btn-animate-shake">Shake</button>
</div>

<!-- CTA button with attention animation -->
<button class="btn-cta animate-attention">Call to Action</button>
```

**Form Animations**
```html
<!-- Form with staggered field animation -->
<form class="form-stagger">
  <div class="form-group">
    <input class="form-field-animate animate-focus" type="text">
  </div>
  <div class="form-group">
    <input class="form-field-animate animate-focus" type="email">
  </div>
  <button type="submit" class="btn btn-animate-view">Submit</button>
</form>
```

**Table Animations**
```html
<!-- Table with comprehensive animations -->
<div class="table-container table-animate-view">
  <table class="table table-stagger">
    <thead class="table-header-animate">
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr class="table-row-animate">
        <td>John Doe</td>
        <td>john@example.com</td>
        <td class="table-actions animate-actions">
          <button class="btn">Edit</button>
          <button class="btn">Delete</button>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

**Angular Component Integration**
```typescript
export class MyComponent extends ApplicationPage {
  override onViewInit(): void {
    // Animations are handled automatically by the JavaScript system
    // No manual initialization needed for standard patterns
  }
  
  // Manual animation triggering if needed
  triggerSuccessAnimation(): void {
    const button = document.querySelector('.submit-btn');
    button?.classList.add('btn-success', 'animate-success');
  }
  
  triggerErrorAnimation(): void {
    const form = document.querySelector('.form-field');
    form?.classList.add('animate-error');
  }
}
```

This animation system provides smooth, performant animations that enhance user experience while maintaining accessibility standards and mobile performance.

## 🎯 Quick Reference & Cheat Sheet

### Essential SASS Pattern (Copy-Paste Ready)
```sass
// Component Template - Always start with this
@use '../../../styles/_all' as *

.my-component
  // Theme colors (auto light/dark)
  background: $surface-primary
  color: $text-primary
  border: 1px solid $border-primary
  
  // Responsive spacing (auto-scales)
  @include padding-md    // 12px → 32px
  @include margin-lg     // 16px → 48px
  
  // Direction support (RTL/LTR)
  @include text-align-start
  
  // Typography
  font-family: $font-family-primary
  font-size: $font-size-base
  
  // Interactive states
  &:hover
    background: $hover-primary
    box-shadow: $shadow-md
    transform: translateY(-2px)
    
  &:focus
    outline: 2px solid $focus-ring
    outline-offset: 2px
  
  // Responsive behavior
  @include mobile-only
    @include padding-sm
    
  @include desktop-up
    @include padding-xl
    max-width: 1200px
    
  // Border radius (direction-aware)
  @include border-start-start-radius($border-radius-md)
  @include border-start-end-radius($border-radius-sm)
```

### Angular Component Template
```typescript
// TypeScript Component Pattern
@Component({
  selector: 'app-my-component',
  templateUrl: './my-component.component.html',
  styleUrl: './my-component.component.sass',  // ⭐ Always .sass
  standalone: true,
  imports: [CommonModule, MaterialModule]
})
export class MyComponentComponent extends ApplicationPage {
  override onViewInit(): void {
    this.loadData();
  }
  
  private loadData(): void {
    this.request(this.dataService.getData(), {
      showToast: true,
      onSuccess: (data) => {
        this.data = data;
        this.setPageState('loaded');
      }
    });
  }
}
```

### Most Used SASS Variables
```sass
// Colors (theme-aware)
$surface-primary          // Main backgrounds
$text-primary            // Main text
$color-primary           // Brand colors
$status-success          // Success states
$border-primary          // Borders

// Spacing (responsive)
@include padding-sm      // Small padding
@include padding-md      // Medium padding  
@include padding-lg      // Large padding
@include margin-sm       // Small margin
@include gap-md          // Flexbox/grid gap

// Typography
$font-family-primary     // Main font
$font-size-base         // Base font size
$font-weight-medium     // Medium weight

// Interactive
$hover-primary          // Hover states
$focus-ring            // Focus outlines
$transition-normal     // Standard transitions
```

### Responsive Breakpoints
```sass
@include mobile-only     // max-width: 575.98px
@include tablet-up       // min-width: 576px
@include laptop-up       // min-width: 768px  
@include desktop-up      // min-width: 992px
@include large-up        // min-width: 1200px
```

### Direction Support (RTL/LTR)
```sass
@include text-align-start      // RTL/LTR text alignment
@include margin-start($value)  // Direction-aware margins
@include padding-end($value)   // Direction-aware padding
@include flip-rtl             // Flip icons in RTL

// Border radius (direction-aware)
@include border-start-start-radius($value)
@include border-start-end-radius($value)
@include border-end-start-radius($value)
@include border-end-end-radius($value)
```

### Common Utility Classes
```sass
// Layout
.flex, .flex-center, .flex-between
.grid, .grid-cols-2, .grid-cols-3

// Spacing
.p-sm, .p-md, .p-lg          // Responsive padding
.m-sm, .m-md, .m-lg          // Responsive margin

// Typography  
.text-sm, .text-base, .text-lg
.font-medium, .font-bold

// Colors
.text-primary, .text-secondary
.bg-primary, .bg-surface
```

## 📋 Development Checklist

### Before Creating a Component:
- [ ] Plan responsive behavior (mobile-first)
- [ ] Consider theme switching (light/dark)
- [ ] Think about RTL/LTR support
- [ ] Choose appropriate base class
- [ ] Plan component variants/states
- [ ] Consider directional border radius needs

### Component Creation Checklist:
- [ ] Import unified SASS system: `@use '../_all' as *`
- [ ] Use theme variables for colors
- [ ] Use responsive mixins for spacing
- [ ] Add direction support with mixins (including border-radius)
- [ ] Include interactive states (hover, focus, active)
- [ ] Test responsive behavior
- [ ] Extend appropriate base class
- [ ] Use `request()` method for API calls
- [ ] Add translation keys for text
- [ ] Include accessibility attributes
- [ ] Use directional border radius mixins where needed

### Before Deployment:
- [ ] Test light/dark theme switching
- [ ] Test RTL/LTR layouts (including border radius behavior)
- [ ] Verify responsive behavior on all devices
- [ ] Check accessibility with screen readers
- [ ] Validate TypeScript types
- [ ] Run linting checks
- [ ] Test animations and interactions
- [ ] Verify translation keys work
- [ ] Ensure all SASS variables are properly defined

## 🔗 Additional Resources

- **Complete SASS Guide**: `SASS_DESIGN_SYSTEM_GUIDE.md` (comprehensive documentation)
- **Base Classes**: `src/app/shared/base/` (ApplicationPage, ApplicationDialog, etc.)
- **Utility Functions**: `src/app/shared/utils/` (array, string, form helpers)
- **Theme System**: `src/styles/_theme.sass` (color system and theming)
- **Animation System**: `src/styles/animations.sass` (comprehensive animations)
- **Component Examples**: `src/styles/components/` (button, form, table examples)

This project provides a production-ready foundation for enterprise Angular applications with advanced features like dynamic forms, real-time notifications, comprehensive permission systems, flexible data management, and a complete animation system. 

### **🔥 Current Enhanced State (Latest Updates)**

**Complete SASS System**: All components (button.sass, form.sass, table.sass, layout.sass) are fully implemented with comprehensive functionality including:
- ✅ All directional border radius utilities (border-start-start-radius, border-start-end-radius, etc.)
- ✅ Complete variable system with button, form, and table specific variables
- ✅ Full theme integration with CSS custom properties
- ✅ Responsive auto-scaling utilities
- ✅ RTL/LTR directional support
- ✅ Accessibility enhancements
- ✅ Print styles and mobile optimizations

**Build System**: All missing SASS variables and mixins have been added and validated. The project builds without errors and includes comprehensive utility classes for rapid development.

**Architecture**: Complete modular architecture with organized directory structure, base classes for consistent patterns, comprehensive service layer, validation system, models, interceptors, and permission management.

Always follow the modular SASS architecture and base class patterns for consistent, maintainable, and performant components. All border radius utilities including `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, and `border-end-end-radius` are available and fully functional.