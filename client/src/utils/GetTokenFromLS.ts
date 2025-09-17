

export const GetTokenFromLS=() => {
  try {
    const saved = localStorage.getItem('token');
    return saved || null;
  } catch {
    return null;
  }
}
