/**
 * @amlplugins/google-cloud-scheduler
 *
 * Thin namespaced re-export of the native @google-cloud/scheduler SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Cloud Scheduler.
 */

import * as _sdk from "@google-cloud/scheduler";
export * from "@google-cloud/scheduler";
export { _sdk as sdk };
export default _sdk;
