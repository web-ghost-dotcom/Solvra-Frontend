'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const sections = [
    { id: 'introduction', title: 'Introduction' },
    { id: 'installation', title: 'Installation' },
    { id: 'quickstart', title: 'Quick Start' },
    { id: 'writing-specs', title: 'Writing Specifications' },
    { id: 'running-verification', title: 'Running Verification' },
    { id: 'configuration', title: 'Configuration' },
    { id: 'advanced', title: 'Advanced Usage' },
    { id: 'api-reference', title: 'API Reference' },
    { id: 'troubleshooting', title: 'Troubleshooting' },
];

export default function Documentation() {
    const [activeSection, setActiveSection] = useState('introduction');

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 100;

            for (const section of sections) {
                const element = document.getElementById(section.id);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section.id);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
    };

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-zinc-900">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link href="/" className="text-xl font-light tracking-tight hover:text-zinc-400 transition-colors">
                        SOLVRA
                    </Link>
                    <nav className="flex gap-8 text-sm">
                        <Link href="/" className="text-zinc-400 hover:text-white transition-colors">
                            Home
                        </Link>
                        <Link href="/docs" className="text-white">
                            Documentation
                        </Link>
                    </nav>
                </div>
            </header>

            <div className="pt-20 flex">
                {/* Sidebar TOC */}
                <aside className="hidden lg:block fixed left-0 top-20 bottom-0 w-64 border-r border-zinc-900 overflow-y-auto">
                    <nav className="p-6">
                        <div className="text-xs uppercase tracking-wider text-zinc-600 mb-4">Contents</div>
                        <ul className="space-y-2">
                            {sections.map((section) => (
                                <li key={section.id}>
                                    <button
                                        onClick={() => scrollToSection(section.id)}
                                        className={`text-sm text-left w-full py-1 transition-colors ${activeSection === section.id
                                                ? 'text-white font-medium'
                                                : 'text-zinc-500 hover:text-zinc-300'
                                            }`}
                                    >
                                        {section.title}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 lg:ml-64 px-6 lg:px-12 py-12 max-w-4xl">
                    {/* Introduction */}
                    <section id="introduction" className="mb-24">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h1 className="text-5xl font-light mb-6 tracking-tight">Documentation</h1>
                            <p className="text-xl text-zinc-400 mb-8">
                                Complete guide to formal verification with Solvra
                            </p>

                            <div className="prose prose-invert max-w-none">
                                <p className="text-zinc-400 leading-relaxed">
                                    Solvra is a complete blockchain symbolic executor that enables formal verification
                                    of smart contracts. Unlike traditional testing that checks specific inputs, Solvra
                                    explores all possible execution paths using symbolic values and mathematical proofs.
                                </p>

                                <div className="mt-8 p-6 border border-zinc-800 bg-zinc-900/30">
                                    <h3 className="text-lg font-medium mb-3">What you&apos;ll learn</h3>
                                    <ul className="space-y-2 text-zinc-400">
                                        <li>• How to install and configure Solvra</li>
                                        <li>• Writing formal specifications for your contracts</li>
                                        <li>• Running symbolic execution and interpreting results</li>
                                        <li>• Advanced verification techniques and optimizations</li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    </section>

                    {/* Installation */}
                    <section id="installation" className="mb-24">
                        <h2 className="text-3xl font-light mb-6 tracking-tight">Installation</h2>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-xl font-medium mb-3">Prerequisites</h3>
                                <p className="text-zinc-400 mb-4">
                                    Before installing Solvra, ensure you have:
                                </p>
                                <ul className="space-y-2 text-zinc-400 ml-6">
                                    <li>• Rust 1.70 or higher</li>
                                    <li>• Z3 SMT solver (v4.12+)</li>
                                    <li>• Foundry or Hardhat</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-xl font-medium mb-3">Install via Cargo</h3>
                                <div className="rounded-sm border border-zinc-800 bg-black p-6 font-mono text-sm overflow-x-auto">
                                    <pre className="text-zinc-400">
                                        <code>{`cargo install solvra

# Verify installation
solvra --version`}</code>
                                    </pre>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-medium mb-3">Install Z3 Solver</h3>
                                <div className="rounded-sm border border-zinc-800 bg-black p-6 font-mono text-sm overflow-x-auto">
                                    <pre className="text-zinc-400">
                                        <code>{`# macOS
brew install z3

# Ubuntu/Debian
sudo apt-get install z3

# Build from source
git clone https://github.com/Z3Prover/z3.git
cd z3
python scripts/mk_make.py
cd build && make && sudo make install`}</code>
                                    </pre>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Quick Start */}
                    <section id="quickstart" className="mb-24">
                        <h2 className="text-3xl font-light mb-6 tracking-tight">Quick Start</h2>

                        <div className="space-y-6">
                            <p className="text-zinc-400">
                                Let&apos;s verify a simple token contract in under 5 minutes.
                            </p>

                            <div>
                                <h3 className="text-xl font-medium mb-3">1. Create a test contract</h3>
                                <div className="rounded-sm border border-zinc-800 bg-black p-6 font-mono text-xs overflow-x-auto">
                                    <div className="text-zinc-600 mb-2">{`// test/TokenTest.sol`}</div>
                                    <pre className="text-zinc-400">
                                        <code>{`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "../src/Token.sol";

contract TokenTest {
    Token token;
    
    function setUp() public {
        token = new Token(1000000);
    }
    
    /// @custom:solvra --solver-timeout 60
    function check_balance_never_exceeds_supply(
        address user
    ) public view {
        uint256 balance = token.balanceOf(user);
        uint256 supply = token.totalSupply();
        
        // This must hold for all possible states
        assert(balance <= supply);
    }
    
    /// @custom:solvra
    function check_transfer_preserves_sum(
        address from,
        address to,
        uint256 amount
    ) public {
        uint256 balanceFromBefore = token.balanceOf(from);
        uint256 balanceToBefore = token.balanceOf(to);
        uint256 sumBefore = balanceFromBefore + balanceToBefore;
        
        // Assume transfer succeeds
        vm.assume(balanceFromBefore >= amount);
        vm.prank(from);
        token.transfer(to, amount);
        
        uint256 balanceFromAfter = token.balanceOf(from);
        uint256 balanceToAfter = token.balanceOf(to);
        uint256 sumAfter = balanceFromAfter + balanceToAfter;
        
        // Sum should be preserved
        assert(sumAfter == sumBefore);
    }
}`}</code>
                                    </pre>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-medium mb-3">2. Run verification</h3>
                                <div className="rounded-sm border border-zinc-800 bg-black p-6 font-mono text-sm overflow-x-auto">
                                    <pre className="text-zinc-400">
                                        <code>{`solvra verify test/TokenTest.sol

# Output:
Running 2 tests for test/TokenTest.sol:TokenTest
[PASS] check_balance_never_exceeds_supply(address) (paths: 128, time: 0.45s)
[PASS] check_transfer_preserves_sum(address,address,uint256) (paths: 512, time: 1.2s)
Test result: ok. 2 passed; 0 failed`}</code>
                                    </pre>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Writing Specifications */}
                    <section id="writing-specs" className="mb-24">
                        <h2 className="text-3xl font-light mb-6 tracking-tight">Writing Specifications</h2>

                        <div className="space-y-6">
                            <p className="text-zinc-400">
                                Specifications are written as Solidity functions with assertions. Solvra explores
                                all possible execution paths to verify these properties hold.
                            </p>

                            <div>
                                <h3 className="text-xl font-medium mb-3">Property Types</h3>

                                <div className="space-y-4">
                                    <div className="border-l-2 border-zinc-800 pl-6">
                                        <h4 className="font-medium mb-2">Invariants</h4>
                                        <p className="text-zinc-400 text-sm mb-3">
                                            Properties that must hold in all states
                                        </p>
                                        <div className="rounded-sm border border-zinc-800 bg-black p-4 font-mono text-xs overflow-x-auto">
                                            <pre className="text-zinc-400">
                                                <code>{`function check_invariant() public view {
    assert(token.totalSupply() >= 0);
    assert(token.balanceOf(address(this)) <= token.totalSupply());
}`}</code>
                                            </pre>
                                        </div>
                                    </div>

                                    <div className="border-l-2 border-zinc-800 pl-6">
                                        <h4 className="font-medium mb-2">Safety Properties</h4>
                                        <p className="text-zinc-400 text-sm mb-3">
                                            Bad states that should never be reached
                                        </p>
                                        <div className="rounded-sm border border-zinc-800 bg-black p-4 font-mono text-xs overflow-x-auto">
                                            <pre className="text-zinc-400">
                                                <code>{`function check_no_unauthorized_mint(address caller) public {
    vm.assume(caller != owner);
    
    uint256 supplyBefore = token.totalSupply();
    vm.prank(caller);
    vm.expectRevert();
    token.mint(caller, 1000);
    
    assert(token.totalSupply() == supplyBefore);
}`}</code>
                                            </pre>
                                        </div>
                                    </div>

                                    <div className="border-l-2 border-zinc-800 pl-6">
                                        <h4 className="font-medium mb-2">Liveness Properties</h4>
                                        <p className="text-zinc-400 text-sm mb-3">
                                            Good states that should eventually be reachable
                                        </p>
                                        <div className="rounded-sm border border-zinc-800 bg-black p-4 font-mono text-xs overflow-x-auto">
                                            <pre className="text-zinc-400">
                                                <code>{`function check_funds_can_be_withdrawn(address owner) public {
    vm.assume(vault.balanceOf(owner) > 0);
    
    vm.prank(owner);
    vault.withdraw();
    
    assert(address(owner).balance > 0);
}`}</code>
                                            </pre>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Running Verification */}
                    <section id="running-verification" className="mb-24">
                        <h2 className="text-3xl font-light mb-6 tracking-tight">Running Verification</h2>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-xl font-medium mb-3">Basic Usage</h3>
                                <div className="rounded-sm border border-zinc-800 bg-black p-6 font-mono text-sm overflow-x-auto">
                                    <pre className="text-zinc-400">
                                        <code>{`# Verify all tests in a file
solvra verify test/MyTest.sol

# Verify specific function
solvra verify test/MyTest.sol --function check_invariant

# Run with custom timeout
solvra verify test/MyTest.sol --timeout 120

# Verbose output with solver statistics
solvra verify test/MyTest.sol --verbose`}</code>
                                    </pre>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-medium mb-3">Interpreting Results</h3>

                                <div className="space-y-4">
                                    <div className="rounded-sm border border-zinc-800 bg-black p-6">
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="w-2 h-2 rounded-full bg-green-500" />
                                            <span className="font-medium">PASS</span>
                                        </div>
                                        <p className="text-zinc-400 text-sm">
                                            The property holds for all possible execution paths. No counterexample found.
                                        </p>
                                    </div>

                                    <div className="rounded-sm border border-zinc-800 bg-black p-6">
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="w-2 h-2 rounded-full bg-red-500" />
                                            <span className="font-medium">FAIL</span>
                                        </div>
                                        <p className="text-zinc-400 text-sm mb-3">
                                            A counterexample was found. Solvra provides concrete values that violate the assertion:
                                        </p>
                                        <div className="bg-zinc-950 p-4 font-mono text-xs">
                                            <pre className="text-red-400">
                                                <code>{`Counterexample:
  amount = 115792089237316195423570985008687907853269984665640564039457584007913129639935
  balance = 1000
  
Path condition:
  (and (bvuge amount balance) (= balance 1000))`}</code>
                                            </pre>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Configuration */}
                    <section id="configuration" className="mb-24">
                        <h2 className="text-3xl font-light mb-6 tracking-tight">Configuration</h2>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-xl font-medium mb-3">solvra.toml</h3>
                                <p className="text-zinc-400 mb-4">
                                    Create a configuration file in your project root:
                                </p>
                                <div className="rounded-sm border border-zinc-800 bg-black p-6 font-mono text-xs overflow-x-auto">
                                    <pre className="text-zinc-400">
                                        <code>{`[verification]
# Maximum solver timeout per assertion (seconds)
timeout = 60

# Maximum loop iterations to unroll
max_loop_iterations = 5

# Maximum recursion depth
max_recursion_depth = 10

# Solver backend (z3, cvc5, bitwuzla)
solver = "z3"

[optimization]
# Enable constraint caching
cache_constraints = true

# Use incremental solving
incremental = true

# Parallel path exploration
parallel = true
num_workers = 4

[output]
# Verbosity level (0-3)
verbosity = 1

# Show solver statistics
show_stats = true

# Generate counterexample trace
generate_trace = true`}</code>
                                    </pre>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-medium mb-3">Per-function Configuration</h3>
                                <p className="text-zinc-400 mb-4">
                                    Use natspec comments to configure individual tests:
                                </p>
                                <div className="rounded-sm border border-zinc-800 bg-black p-6 font-mono text-xs overflow-x-auto">
                                    <pre className="text-zinc-400">
                                        <code>{`/// @custom:solvra --solver-timeout 120
/// @custom:solvra --max-depth 15
/// @custom:solvra --solver cvc5
function check_complex_property() public {
    // verification code
}`}</code>
                                    </pre>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Advanced Usage */}
                    <section id="advanced" className="mb-24">
                        <h2 className="text-3xl font-light mb-6 tracking-tight">Advanced Usage</h2>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-xl font-medium mb-3">Symbolic Addresses</h3>
                                <div className="rounded-sm border border-zinc-800 bg-black p-6 font-mono text-xs overflow-x-auto">
                                    <pre className="text-zinc-400">
                                        <code>{`function check_any_user_cant_drain(address attacker) public {
    vm.assume(attacker != owner);
    
    uint256 vaultBalanceBefore = vault.balance();
    
    // Try any method the attacker could call
    vm.prank(attacker);
    (bool success, ) = address(vault).call{value: 0}(
        abi.encodeWithSignature("withdraw()")
    );
    
    assert(vault.balance() == vaultBalanceBefore);
}`}</code>
                                    </pre>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-medium mb-3">Loop Handling</h3>
                                <div className="rounded-sm border border-zinc-800 bg-black p-6 font-mono text-xs overflow-x-auto">
                                    <pre className="text-zinc-400">
                                        <code>{`/// @custom:solvra --max-loop-iterations 10
function check_sum_calculation(uint256[] memory values) public pure {
    vm.assume(values.length <= 10);
    
    uint256 sum = 0;
    for (uint i = 0; i < values.length; i++) {
        sum += values[i];
    }
    
    // Check for overflow
    assert(sum >= 0);
}`}</code>
                                    </pre>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-medium mb-3">Path Explosion Mitigation</h3>
                                <p className="text-zinc-400 mb-4">
                                    Use assumptions to prune unrealistic paths:
                                </p>
                                <div className="rounded-sm border border-zinc-800 bg-black p-6 font-mono text-xs overflow-x-auto">
                                    <pre className="text-zinc-400">
                                        <code>{`function check_realistic_scenario(uint256 amount) public {
    // Constrain to realistic values
    vm.assume(amount > 0 && amount < 1_000_000 ether);
    vm.assume(amount % 1 ether == 0); // Only whole ether amounts
    
    // Now verify with constrained space
    token.transfer(recipient, amount);
    assert(token.balanceOf(recipient) >= amount);
}`}</code>
                                    </pre>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* API Reference */}
                    <section id="api-reference" className="mb-24">
                        <h2 className="text-3xl font-light mb-6 tracking-tight">API Reference</h2>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-xl font-medium mb-3">VM Cheatcodes</h3>
                                <div className="space-y-4">
                                    {[
                                        { name: 'vm.assume(bool)', desc: 'Add path constraint (prune if false)' },
                                        { name: 'vm.prank(address)', desc: 'Set msg.sender for next call' },
                                        { name: 'vm.roll(uint256)', desc: 'Set block.number' },
                                        { name: 'vm.warp(uint256)', desc: 'Set block.timestamp' },
                                        { name: 'vm.deal(address, uint256)', desc: 'Set ETH balance' },
                                        { name: 'vm.expectRevert()', desc: 'Expect next call to revert' },
                                    ].map((cmd, i) => (
                                        <div key={i} className="border-l-2 border-zinc-800 pl-6">
                                            <code className="text-sm font-mono text-white">{cmd.name}</code>
                                            <p className="text-zinc-400 text-sm mt-1">{cmd.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-medium mb-3">Command Line Options</h3>
                                <div className="rounded-sm border border-zinc-800 bg-black p-6 font-mono text-xs overflow-x-auto">
                                    <pre className="text-zinc-400">
                                        <code>{`solvra verify [OPTIONS] <FILE>

OPTIONS:
    --function <NAME>      Verify specific function
    --timeout <SECONDS>    Solver timeout per assertion
    --solver <SOLVER>      Choose solver: z3, cvc5, bitwuzla
    --parallel             Enable parallel verification
    --workers <N>          Number of worker threads
    --verbose              Show detailed output
    --stats                Show solver statistics
    --trace                Generate execution traces
    --config <FILE>        Custom config file path`}</code>
                                    </pre>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Troubleshooting */}
                    <section id="troubleshooting" className="mb-24">
                        <h2 className="text-3xl font-light mb-6 tracking-tight">Troubleshooting</h2>

                        <div className="space-y-6">
                            {[
                                {
                                    issue: 'Timeout errors',
                                    solution: 'Increase --timeout or add more vm.assume() constraints to reduce path space',
                                    code: 'solvra verify test.sol --timeout 300'
                                },
                                {
                                    issue: 'Path explosion (too many paths)',
                                    solution: 'Add realistic constraints, reduce loop iterations, or use --max-depth',
                                    code: 'vm.assume(value < 1000000); // Limit symbolic values'
                                },
                                {
                                    issue: 'Z3 solver crashes',
                                    solution: 'Try alternative solver or update Z3 to latest version',
                                    code: 'solvra verify test.sol --solver cvc5'
                                },
                                {
                                    issue: 'Memory exhaustion',
                                    solution: 'Enable incremental solving or reduce parallel workers',
                                    code: 'solvra verify test.sol --workers 2'
                                },
                            ].map((item, i) => (
                                <div key={i} className="border border-zinc-800 p-6">
                                    <h3 className="font-medium mb-2">{item.issue}</h3>
                                    <p className="text-zinc-400 text-sm mb-3">{item.solution}</p>
                                    {item.code && (
                                        <div className="rounded-sm border border-zinc-800 bg-black p-4 font-mono text-xs overflow-x-auto">
                                            <pre className="text-zinc-400">
                                                <code>{item.code}</code>
                                            </pre>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 p-6 border border-zinc-800 bg-zinc-900/30">
                            <h3 className="font-medium mb-3">Need more help?</h3>
                            <p className="text-zinc-400 text-sm mb-4">
                                Join our community or reach out to the team:
                            </p>
                            <div className="flex flex-wrap gap-4 text-sm">
                                <a href="#" className="text-zinc-400 hover:text-white transition-colors">GitHub Discussions →</a>
                                <a href="#" className="text-zinc-400 hover:text-white transition-colors">Discord →</a>
                                <a href="#" className="text-zinc-400 hover:text-white transition-colors">Contact Support →</a>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
}
