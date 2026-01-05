/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as causes from "../causes.js";
import type * as contacts from "../contacts.js";
import type * as donations from "../donations.js";
import type * as emails from "../emails.js";
import type * as gallery from "../gallery.js";
import type * as http from "../http.js";
import type * as mpesa from "../mpesa.js";
import type * as mpesaInternal from "../mpesaInternal.js";
import type * as news from "../news.js";
import type * as settings from "../settings.js";
import type * as users from "../users.js";
import type * as visitations from "../visitations.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

/**
 * A utility for referencing Convex functions in your app's API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
declare const fullApi: ApiFromModules<{
  causes: typeof causes;
  contacts: typeof contacts;
  donations: typeof donations;
  emails: typeof emails;
  gallery: typeof gallery;
  http: typeof http;
  mpesa: typeof mpesa;
  mpesaInternal: typeof mpesaInternal;
  news: typeof news;
  settings: typeof settings;
  users: typeof users;
  visitations: typeof visitations;
}>;
declare const fullApiWithMounts: typeof fullApi;

export declare const api: FilterApi<
  typeof fullApiWithMounts,
  FunctionReference<any, "public">
>;
export declare const internal: FilterApi<
  typeof fullApiWithMounts,
  FunctionReference<any, "internal">
>;

export declare const components: {};
