declare namespace NodeJS {
  interface ProcessEnv {
    /** API URL */
    NEXT_PUBLIC_API_URL: string;

    /** Gmail credentials */
    GMAIL_USER: string;
    GMAIL_APP_PASSWORD: string;
    MAIL_FROM_NAME: string;
  }
}
