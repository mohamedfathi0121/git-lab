// Shared starter. Developer A and B should change the same return line differently.
export function login(username, password) {
  if (!username || !password) return 'Enter credentials';
  return 'Signed in';
}
