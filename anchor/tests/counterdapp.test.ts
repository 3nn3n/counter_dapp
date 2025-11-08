import {describe, it, expect, beforeAll} from "vitest";

import {Program} from "@coral-xyz/anchor";
import { Counterdapp } from "../target/types/counterdapp";
import { startAnchor, BankrunProvider } from "anchor-bankrun";
import * as anchor from "@coral-xyz/anchor"
import {PublicKey} from "@solana/web3.js"

const IDL = require("../target/idl/counterdapp.json");

const programAddress = new PublicKey("JAVuBXeBZqXNtS73azhBDAoYaaAFfo4gWXoZe2e7Jf8H")

describe("counter", () => {
  let context: any;
  let provider;
  let counterProgram: any;

  beforeAll(async () => {
    context = await startAnchor("", [{name: "counterdapp", programId: programAddress}], []);

	  provider = new BankrunProvider(context);

	  counterProgram = new Program<Counterdapp>(
		  IDL,
	    provider,
    	);

  })
  it("initialize counter", async () => {
    await counterProgram.methods.initializeCounter(
      new anchor.BN(1),
    ).rpc();

    const [counterAddress] = PublicKey.findProgramAddressSync(
      [new anchor.BN(1).toArrayLike(Buffer, "le", 8)],
      programAddress,
    )

    const counter = await counterProgram.account.counter.fetch(counterAddress);
    console.log(counter);

    expect(counter.counterId.toNumber()).toEqual(1);

  });

  it("increment counter", async () => {
    await counterProgram.methods.incrementCounter(
      new anchor.BN(1),
    )
    .rpc();
    const [incrementAddress] = PublicKey.findProgramAddressSync(
      [new anchor.BN(1).toArrayLike(Buffer, "le", 8)],
      programAddress,
    );
    const increment = await counterProgram.account.counter.fetch(incrementAddress);
    console.log(increment);
    expect(increment.counterAmount.toNumber()).toEqual(1);
  });
  
  it("increment counter", async () => {
    await counterProgram.methods.incrementCounter(
      new anchor.BN(1),
    )
    .rpc();

    const [incrementAddress] = PublicKey.findProgramAddressSync(
      [new anchor.BN(1).toArrayLike(Buffer, "le", 8)],
      programAddress,
    );
    const increment = await counterProgram.account.counter.fetch(incrementAddress);
    console.log(increment);
    expect(increment.counterAmount.toNumber()).toEqual(2);
  });

  it("increment counter", async () => {
    await counterProgram.methods.incrementCounter(
      new anchor.BN(1),
    )
    .rpc();

    const [incrementAddress] = PublicKey.findProgramAddressSync(
      [new anchor.BN(1).toArrayLike(Buffer, "le", 8)],
      programAddress,
    );
    const increment = await counterProgram.account.counter.fetch(incrementAddress);
    console.log(increment);
    expect(increment.counterAmount.toNumber()).toEqual(3);
  });

  it("decrement counter", async () => {
    await counterProgram.methods.decrementCounter(
      new anchor.BN(1),
    )
    .rpc();

    const [decrementAddress] = PublicKey.findProgramAddressSync(
      [new anchor.BN(1).toArrayLike(Buffer, "le", 8)],
      programAddress,
    );
    const decrement = await counterProgram.account.counter.fetch(decrementAddress);
    console.log(decrement);
    expect(decrement.counterAmount.toNumber()).toEqual(2);
  });

  it("reset counter to 0", async () => {
    await counterProgram.methods.resetCounter(
      new anchor.BN(1),
    )
    .rpc();

    const [resetAddress] = PublicKey.findProgramAddressSync(
      [new anchor.BN(1).toArrayLike(Buffer, "le", 8)],
      programAddress,
    );
    const reset = await counterProgram.account.counter.fetch(resetAddress);
    console.log(reset);
    expect(reset.counterAmount.toNumber()).toEqual(0);
  });

  it("increment counter", async () => {
    await counterProgram.methods.incrementCounter(
      new anchor.BN(1),
    )
    .rpc();

    const [incrementAddress] = PublicKey.findProgramAddressSync(
      [new anchor.BN(1).toArrayLike(Buffer, "le", 8)],
      programAddress,
    );
    const increment = await counterProgram.account.counter.fetch(incrementAddress);
    console.log(increment);
    expect(increment.counterAmount.toNumber()).toEqual(1);
  });

  
})