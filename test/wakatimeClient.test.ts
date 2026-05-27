/// <reference types="mocha" />

import { assert } from "chai";
import { getWakaTimeOperatingSystem } from "../src/modules/wakatimeClient";
import { shouldTrackReadingActivity } from "../src/modules/readingTracker";

describe("WakaTimeClient", function () {
  it("formats Zotero appinfo as a WakaTime-recognizable operating system", function () {
    assert.equal(
      getWakaTimeOperatingSystem("Darwin", "x86_64-gcc3"),
      "darwin-x86_64",
    );
    assert.equal(
      getWakaTimeOperatingSystem("Darwin", "aarch64-gcc3"),
      "darwin-arm64",
    );
    assert.equal(
      getWakaTimeOperatingSystem("WINNT", "x86_64-msvc"),
      "windows-x86_64",
    );
  });

  it("tracks only when Zotero is active and the user is not idle", function () {
    assert.isTrue(
      shouldTrackReadingActivity({
        isZoteroActive: true,
        idleMilliseconds: 60 * 1000,
      }),
    );
    assert.isFalse(
      shouldTrackReadingActivity({
        isZoteroActive: false,
        idleMilliseconds: 60 * 1000,
      }),
    );
    assert.isFalse(
      shouldTrackReadingActivity({
        isZoteroActive: true,
        idleMilliseconds: 5 * 60 * 1000,
      }),
    );
  });
});
