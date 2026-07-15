declare namespace Cloudflare {
  interface Env {
    ASSETS: Fetcher;
    IMAGES: ImagesBinding;
  }
}

interface ImagesBinding {
  input(stream: ReadableStream): {
    transform(options: Record<string, unknown>): {
      output(options: {
        format: string;
        quality: number;
      }): Promise<{ response(): Response }>;
    };
  };
}
