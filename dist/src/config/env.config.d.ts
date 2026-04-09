declare const _default: (() => {
    port: number;
    databaseUrl: string | undefined;
    jwtSecret: string | undefined;
    tvWebhookSecret: string | undefined;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    port: number;
    databaseUrl: string | undefined;
    jwtSecret: string | undefined;
    tvWebhookSecret: string | undefined;
}>;
export default _default;
