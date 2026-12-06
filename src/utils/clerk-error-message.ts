type ClerkFlowError = {
  longMessage?: string;
  message: string;
};

export function getClerkErrorMessage(error: ClerkFlowError) {
  return error.longMessage || error.message;
}
