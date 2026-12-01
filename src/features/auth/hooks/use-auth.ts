'use client';

import * as React from 'react';
import { AuthContext } from '@/components/providers/auth-provider';
import type { AuthContextValue } from '../types/auth.types';

export function useAuth(): AuthContextValue {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return context;
}
