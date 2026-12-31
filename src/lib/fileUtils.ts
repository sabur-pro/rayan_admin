export function getFileExtension(filePath: string): string {
  return filePath.split('.').pop()?.toLowerCase() || '';
}

export function getFileName(filePath: string): string {
  return filePath.split('/').pop() || filePath;
}

export function isImageFile(filePath: string): boolean {
  const imageExtensions = ['png', 'jpg', 'jpeg', 'gif', 'bmp', 'webp', 'svg', 'ico'];
  return imageExtensions.includes(getFileExtension(filePath));
}

export function isPdfFile(filePath: string): boolean {
  return getFileExtension(filePath) === 'pdf';
}

export function isVideoFile(filePath: string): boolean {
  const videoExtensions = ['mp4', 'webm', 'ogg', 'mov', 'avi', 'mkv'];
  return videoExtensions.includes(getFileExtension(filePath));
}

export function isAudioFile(filePath: string): boolean {
  const audioExtensions = ['mp3', 'wav', 'ogg', 'aac', 'm4a', 'flac'];
  return audioExtensions.includes(getFileExtension(filePath));
}

export function isOfficeFile(filePath: string): boolean {
  const officeExtensions = ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx'];
  return officeExtensions.includes(getFileExtension(filePath));
}

export function isTextFile(filePath: string): boolean {
  const textExtensions = ['txt', 'md', 'json', 'xml', 'csv', 'log'];
  return textExtensions.includes(getFileExtension(filePath));
}

export function isCodeFile(filePath: string): boolean {
  const codeExtensions = [
    'js', 'ts', 'tsx', 'jsx', 'py', 'java', 'cpp', 'c', 'cs', 
    'php', 'html', 'css', 'scss', 'sass', 'less', 'go', 'rs', 'rb'
  ];
  return codeExtensions.includes(getFileExtension(filePath));
}

export function getFileCategory(filePath: string): string {
  if (isImageFile(filePath)) return 'image';
  if (isPdfFile(filePath)) return 'pdf';
  if (isVideoFile(filePath)) return 'video';
  if (isAudioFile(filePath)) return 'audio';
  if (isOfficeFile(filePath)) return 'office';
  if (isTextFile(filePath)) return 'text';
  if (isCodeFile(filePath)) return 'code';
  return 'other';
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

export function getMimeType(filePath: string): string {
  const extension = getFileExtension(filePath);
  
  const mimeTypes: Record<string, string> = {
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    gif: 'image/gif',
    svg: 'image/svg+xml',
    webp: 'image/webp',
    
    pdf: 'application/pdf',
    doc: 'application/msword',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    xls: 'application/vnd.ms-excel',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ppt: 'application/vnd.ms-powerpoint',
    pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    
    mp4: 'video/mp4',
    webm: 'video/webm',
    ogg: 'video/ogg',
    
    mp3: 'audio/mpeg',
    wav: 'audio/wav',
    
    txt: 'text/plain',
    html: 'text/html',
    css: 'text/css',
    js: 'text/javascript',
    json: 'application/json',
    xml: 'application/xml',
  };
  
  return mimeTypes[extension] || 'application/octet-stream';
}

export function canPreviewInBrowser(filePath: string): boolean {
  const category = getFileCategory(filePath);
  return ['image', 'pdf', 'video', 'audio', 'text', 'code'].includes(category);
}

export function getOfficeViewerUrl(filePath: string): string {
  return `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(filePath)}`;
}

export function getFileTypeColor(filePath: string): string {
  const category = getFileCategory(filePath);
  
  const colors: Record<string, string> = {
    image: 'text-blue-500',
    pdf: 'text-red-500',
    video: 'text-purple-500',
    audio: 'text-green-500',
    office: 'text-orange-500',
    text: 'text-gray-500',
    code: 'text-yellow-500',
    other: 'text-gray-400',
  };
  
  return colors[category] || colors.other;
}

export function createDownloadUrl(filePath: string, fileName?: string): string {
  const url = new URL(filePath);
  if (fileName) {
    url.searchParams.set('download', fileName);
  }
  return url.toString();
}
