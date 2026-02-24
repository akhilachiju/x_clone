export const getS3Url = (key: string | null | undefined) => {
  if (!key) return undefined;
  
  // If it's a full URL with localstack, convert to localhost
  if (key.startsWith('http://localstack:4566')) {
    return key.replace('http://localstack:4566', 'http://localhost:4566');
  }
  
  // If it's already a localhost URL, return as is
  if (key.startsWith('http://localhost:4566')) {
    return key;
  }
  
  // Extract filename from old paths like "/uploads/profiles/123.jpg"
  let filename = key;
  if (key.startsWith('/uploads/') || key.startsWith('uploads/')) {
    filename = key.split('/').pop() || key;
  }
  
  const endpoint = 'http://localhost:4566';
  const bucket = 'x-clone-images';
  return `${endpoint}/${bucket}/${filename}`;
};
