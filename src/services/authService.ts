export interface User {
  username: string;
}

export async function login(username: string, password: string): Promise<{ success: boolean; user?: User; message?: string }> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  // Simple mock login logic (previously on the server)
  if (username && password) {
    return { success: true, user: { username } };
  } else {
    return { success: false, message: "Invalid credentials" };
  }
}
