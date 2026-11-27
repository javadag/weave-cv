import { describe, it, expect } from "vitest"
import { isPrivateIp } from "../../server/utils/ssrf"

describe("isPrivateIp", () => {
  it("blocks IPv4 loopback, RFC1918, link-local metadata, CGNAT, and reserved ranges", () => {
    expect(isPrivateIp("127.0.0.1")).toBe(true)
    expect(isPrivateIp("127.255.255.254")).toBe(true)
    expect(isPrivateIp("10.0.0.1")).toBe(true)
    expect(isPrivateIp("172.16.0.1")).toBe(true)
    expect(isPrivateIp("172.31.255.255")).toBe(true)
    expect(isPrivateIp("192.168.1.1")).toBe(true)
    expect(isPrivateIp("169.254.169.254")).toBe(true)
    expect(isPrivateIp("100.64.0.1")).toBe(true)
    expect(isPrivateIp("0.0.0.0")).toBe(true)
    expect(isPrivateIp("224.0.0.1")).toBe(true)
  })

  it("allows public IPv4 addresses", () => {
    expect(isPrivateIp("8.8.8.8")).toBe(false)
    expect(isPrivateIp("1.1.1.1")).toBe(false)
    expect(isPrivateIp("172.32.0.1")).toBe(false)
    expect(isPrivateIp("192.169.0.1")).toBe(false)
  })

  it("blocks IPv6 loopback, link-local, ULA, and IPv4-mapped private addresses", () => {
    expect(isPrivateIp("::1")).toBe(true)
    expect(isPrivateIp("::")).toBe(true)
    expect(isPrivateIp("fe80::1")).toBe(true)
    expect(isPrivateIp("fc00::1")).toBe(true)
    expect(isPrivateIp("fd12:3456::1")).toBe(true)
    expect(isPrivateIp("::ffff:127.0.0.1")).toBe(true)
    expect(isPrivateIp("::ffff:169.254.169.254")).toBe(true)
  })

  it("allows public IPv6 addresses", () => {
    expect(isPrivateIp("2606:4700:4700::1111")).toBe(false)
    expect(isPrivateIp("2001:4860:4860::8888")).toBe(false)
  })
})
