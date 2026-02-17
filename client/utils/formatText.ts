export const formatAIResponse = (text: string): string => {
  return (
    text
      // Add line breaks before numbered points
      .replace(/(\d+)\.\s+\*\*/g, "\n\n$1. **")
      // Add line breaks after colons that precede descriptions
      .replace(/\*\*:\s+/g, "**:\n")
      // Add spacing between sentences
      .replace(/\.\s+(?=[A-Z])/g, ".\n\n")
      // Clean up any triple+ line breaks
      .replace(/\n{3,}/g, "\n\n")
  );
};
