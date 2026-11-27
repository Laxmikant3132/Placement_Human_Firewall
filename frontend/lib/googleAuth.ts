import { google } from 'googleapis';

export const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
export const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;

export function getOAuth2Client(origin?: string) {
  const redirectUri = process.env.GOOGLE_REDIRECT_URI || (origin ? `${origin}/api/auth/google/callback` : 'http://localhost:3000/api/auth/google/callback');
  return new google.auth.OAuth2(
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
    redirectUri
  );
}

export const oauth2Client = getOAuth2Client();

export const SCOPES = [
  'https://www.googleapis.com/auth/gmail.modify',
  'https://www.googleapis.com/auth/userinfo.email',
  'https://www.googleapis.com/auth/userinfo.profile',
];
