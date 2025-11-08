use anchor_lang::prelude::*;

declare_id!("JAVuBXeBZqXNtS73azhBDAoYaaAFfo4gWXoZe2e7Jf8H");

#[program]
pub mod counterdapp {
    use super::*;

    pub fn initialize_counter(ctx: Context<InitializeCounter>,
                              counter_id: u64
                            ) -> Result<()> {
        let counter = &mut ctx.accounts.counter;
        counter.counter_id = counter_id;
        counter.counter_amount = 0;
        Ok(())
    }

    pub fn increment_counter(ctx: Context<IncrementCounter>,
                             _counter_id: u64,
                            ) -> Result<()> {
        let counter = &mut ctx.accounts.counter;
        counter.counter_amount += 1;
        Ok(())
    }

    pub fn decrement_counter(ctx: Context<DecrementCounter>,
                             _counter_id: u64,
                            ) -> Result<()> {
        let counter = &mut ctx.accounts.counter;
        counter.counter_amount -= 1;
        Ok(())
    }

    pub fn reset_counter(ctx: Context<ResetCounter>,
                         _counter_id: u64,
                        ) -> Result<()> {
        let counter = &mut ctx.accounts.counter;
        counter.counter_amount = 0;
        Ok(())
    }

}

#[derive(Accounts)]
#[instruction(counter_id: u64)]
pub struct ResetCounter<'info> {
    pub signer: Signer<'info>,

    #[account(
        mut,
        seeds = [counter_id.to_le_bytes().as_ref()],
        bump,
    )]
    pub counter: Account<'info, Counter>

}

#[derive(Accounts)]
#[instruction(counter_id: u64)]
pub struct DecrementCounter<'info> {
    pub signer: Signer<'info>,

    #[account(
        mut,
        seeds = [counter_id.to_le_bytes().as_ref()],
        bump,
    )]
    pub counter: Account<'info, Counter>
}

#[derive(Accounts)]
#[instruction(counter_id: u64)]
pub struct IncrementCounter<'info> {
    pub signer: Signer<'info>,
    
    #[account(
        mut,
        seeds = [counter_id.to_le_bytes().as_ref()],
        bump,
    )]
    pub counter: Account<'info, Counter>

}

#[derive(Accounts)]
#[instruction(counter_id: u64)]  //seeds
pub struct InitializeCounter<'info> {
    #[account(mut)]
    pub signer: Signer<'info>,

    #[account(
        init,
        payer = signer,
        space = 8 + Counter::INIT_SPACE,
        seeds = [counter_id.to_le_bytes().as_ref()],
        bump,
    )]
    pub counter: Account<'info, Counter>,

    pub system_program: Program<'info, System>,

}

#[account]
#[derive(InitSpace)]
pub struct Counter {
    pub counter_id: u64,
    pub counter_amount: u64,
}
