export class ExiosCallError extends Error{
    protected status: number;
    constructor(status: number, statusText: string){
        super("ExiosError: " + statusText);
        this.status = status;
    }
}
