/** Planned contracts only. No backend calls or fake APIs are implemented in this demo. */
export interface AdminActor { id:string; email:string; roles:string[]; mfaVerified:boolean; }
export interface PageResult<T>{items:T[];total:number;nextCursor?:string;}
export interface AdminUserSummary { id:string; displayName:string; email:string; accountStatus:'active'|'suspended'|'pending'; updatedAt:string; }
export interface TranslationUsage { sessionId:string;languagePair:string; processedSeconds:number;billableSeconds:number;providerCostLkr:number; }
export interface PaymentRecord { id:string;status:'pending'|'paid'|'failed'|'refunded'; amountMinor:number; currency:'LKR'|string; providerReference:string; }
export interface ReleaseRecord { version:string; channel:'play'|'direct-apk'; status:'draft'|'staged'|'published'; artifactSha256?:string; }
/** The server must validate every operation, scope, role, payment state and provider callback. */
export interface WaveAdminApiContract {
  getCurrentAdmin():Promise<AdminActor>;
  listUsers(query:string,cursor?:string):Promise<PageResult<AdminUserSummary>>;
  listTranslationUsage(cursor?:string):Promise<PageResult<TranslationUsage>>;
  listPayments(cursor?:string):Promise<PageResult<PaymentRecord>>;
  listReleases():Promise<PageResult<ReleaseRecord>>;
}
