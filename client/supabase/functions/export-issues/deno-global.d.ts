// Minimal Deno global ambient to allow safe access to `globalThis.Deno` without `any` casts.
// Extend as needed for additional Deno APIs used by your function.
declare global {
  var Deno:
    | {
        env: {
          get(key: string): string | undefined;
        };
        serve?: (
          handler: (req: Request) => Response | Promise<Response>
        ) => void;
      }
    | undefined;
}

export {};
