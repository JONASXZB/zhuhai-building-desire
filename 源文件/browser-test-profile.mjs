// Keep functional CI coverage while reserving high-resolution previews for local review.
export function browserTestProfile(env = process.env, {offline = false, online = false} = {}) {
  const ci = env.CI === 'true' || env.CI === '1';
  return {
    ci,
    capturePreviews: !ci && !offline && !online,
    viewport: ci ? {width: 960, height: 640} : {width: 1500, height: 1000},
    pixelRatio: ci ? 0.75 : null,
    readyPolling: 250,
  };
}
