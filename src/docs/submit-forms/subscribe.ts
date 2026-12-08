export type SubscribeResult =
  | { success: true }
  | { success: false; error: string };

/** Mock subscription API — 1s delay, fails for test@example.com */
export async function subscribe(email: string): Promise<SubscribeResult> {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (email === 'test@example.com') {
    return {
      success: false,
      error: 'This email is already subscribed.',
    };
  }

  return { success: true };
}
