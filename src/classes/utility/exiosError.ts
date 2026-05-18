export class ExiosError extends Error{
    protected status: number;
    constructor(status: number, err: unknown, fallbackText: string){
        if(err instanceof Error){
            super("ExiosError: " + err.message);
        } else {
            super("ExiosError: " + fallbackText);
        }
        this.status = status;
    }
}
