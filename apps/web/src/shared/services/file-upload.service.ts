export type FileUploadResult = {
  id: string;
  name: string;
  size: number;
  type: string;
};

export const fileUploadService = {
  async prepare(file: File): Promise<FileUploadResult> {
    return {
      id: crypto.randomUUID(),
      name: file.name,
      size: file.size,
      type: file.type,
    };
  },
};
