import React from "react";
import { motion } from "framer-motion";
import { Target, Cpu, ShieldCheck, Zap, ArrowRight, Activity, Users, Globe2 } from "lucide-react";

export const deckSlides = [
  // SLIDE 1: TITLE
  {
    id: "hero",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-5xl mx-auto relative z-10 text-white">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <div className="inline-block border border-neutral-800 bg-neutral-900/50 px-4 py-1.5 rounded-full w-max text-xs uppercase tracking-widest text-neutral-400 mb-4">
            Strategic Proposal '26
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-[7rem] font-medium tracking-tighter leading-[0.95] text-white">
            Integrating Agentic AI <br />
            <span className="text-neutral-500">at BITS Pilani.</span>
          </h1>
          
          <div className="mt-16 flex items-center gap-6 text-neutral-400">
            <div className="h-[1px] w-12 bg-neutral-700" />
            <p className="text-lg tracking-wide uppercase font-mono text-neutral-500">Prepared for: Prof. Sudhir K. Barai</p>
          </div>
        </motion.div>
      </div>
    )
  },

  // SLIDE 2: URGENCY
  {
    id: "urgency",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-6xl mx-auto relative z-20 text-white">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-2 h-2 bg-white rounded-full" />
          <h2 className="text-sm uppercase tracking-widest font-mono text-neutral-400">01 / The Global Shift</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-medium tracking-tight leading-[1.0] mb-8">
              The transition window <span className="text-neutral-500">is closing.</span>
            </h2>
            <p className="text-xl md:text-2xl text-neutral-400 leading-relaxed font-light">
              Taking direct inspiration from MIT's new curriculum and global technical trends, we believe this is a critical moment to implement AI infrastructure within our institution.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-10"
          >
            <div className="border-l border-neutral-800 pl-8">
              <Globe2 className="w-8 h-8 mb-4 text-neutral-300" />
              <h3 className="text-2xl font-medium tracking-tight mb-2">Industry Saturation</h3>
              <p className="text-neutral-500 text-lg font-light">The AI industry is currently at its absolute peak. Institutions that fail to integrate agentic workflows now will face severe technical debt.</p>
            </div>
            <div className="border-l border-neutral-800 pl-8">
              <Activity className="w-8 h-8 mb-4 text-neutral-300" />
              <h3 className="text-2xl font-medium tracking-tight mb-2">Beyond APIs</h3>
              <p className="text-neutral-500 text-lg font-light">We must move the student body beyond simple ChatGPT prompts and into engineering scalable, autonomous AI systems.</p>
            </div>
          </motion.div>
        </div>
      </div>
    )
  },

  // SLIDE 3: LEVERAGE (The Flex)
  {
    id: "leverage",
    content: (
      <div className="flex flex-col justify-center items-center text-center h-full w-full max-w-5xl mx-auto relative z-20 text-white">
         <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8 }}
           className="w-full"
         >
           <h2 className="text-5xl md:text-7xl font-medium tracking-tight leading-[1.0] mb-8">
             We have the <span className="text-white">talent</span>. <br/>
             We have the <span className="text-neutral-500">backing</span>.
           </h2>
           <p className="text-xl md:text-2xl text-neutral-400 font-light max-w-3xl mx-auto mb-16">
             BITS Pilani already houses some of the best AI engineering talent in the country. Our initiative is not starting from zero.
           </p>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl mx-auto">
             <div className="bg-[#0a0a0a] border border-neutral-800 p-8 rounded-2xl flex items-center justify-center gap-4">
               <ShieldCheck className="w-6 h-6 text-neutral-400" />
               <span className="text-2xl font-medium tracking-tight">Backed by <span className="text-white">OpenAI</span></span>
             </div>
             <div className="bg-[#0a0a0a] border border-neutral-800 p-8 rounded-2xl flex items-center justify-center gap-4">
               <ShieldCheck className="w-6 h-6 text-neutral-400" />
               <span className="text-2xl font-medium tracking-tight">Backed by <span className="text-white">Anthropic</span></span>
             </div>
           </div>
         </motion.div>
      </div>
    )
  },

  // SLIDE 4: ADMIN COLLABORATION
  {
    id: "admin",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-6xl mx-auto relative z-20 text-white">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-2 h-2 bg-white rounded-full" />
          <h2 className="text-sm uppercase tracking-widest font-mono text-neutral-400">02 / Institutional Collaboration</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <h2 className="text-5xl md:text-6xl font-medium tracking-tight leading-[1.0] mb-8">
              Automating administrative <br/> friction.
            </h2>
            <p className="text-xl text-neutral-400 font-light leading-relaxed mb-8">
              We want to actively collaborate with the College Administration. We can build and deploy secure, internal agentic tools to streamline your daily processes.
            </p>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Target className="w-6 h-6 text-neutral-500 mt-1" />
                <div>
                  <h4 className="text-xl font-medium">LaTeX & Typst Automation</h4>
                  <p className="text-neutral-500">Automating the generation of official documents, problem sets, and rubrics.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Cpu className="w-6 h-6 text-neutral-500 mt-1" />
                <div>
                  <h4 className="text-xl font-medium">Data Processing Pipelines</h4>
                  <p className="text-neutral-500">Reducing manual overhead in faculty evaluation and institutional reporting.</p>
                </div>
              </li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 bg-[#0a0a0a] border border-neutral-800 p-10 rounded-3xl"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-neutral-800">
               <div className="w-3 h-3 rounded-full bg-neutral-700" />
               <div className="w-3 h-3 rounded-full bg-neutral-700" />
               <div className="w-3 h-3 rounded-full bg-neutral-700" />
            </div>
            <div className="font-mono text-sm lg:text-base text-neutral-400 leading-loose">
              <p><span className="text-white">import</span> AdminFramework <span className="text-white">from</span> '@bits/core'</p>
              <br />
              <p className="text-neutral-600 italic">{'// Initialize secure faculty workflow agent'}</p>
              <p><span className="text-white">const</span> workflow = new <span className="text-white">WorkflowAgent</span>(&#123;</p>
              <p className="pl-6">department: <span className="text-white">'Administration'</span>,</p>
              <p className="pl-6">clearance: <span className="text-white">'Level-1'</span>,</p>
              <p className="pl-6">task: <span className="text-white">'Curriculum Formatting'</span></p>
              <p>&#125;)</p>
              <p className="mt-4"><span className="text-white">await</span> workflow.execute() <span className="text-neutral-600">{'// -> 80% time saved'}</span></p>
            </div>
          </motion.div>
        </div>
      </div>
    )
  },

  // SLIDE 5: NATIONAL IMPACT
  {
    id: "impact",
    content: (
      <div className="flex flex-col justify-center h-full w-full max-w-5xl mx-auto relative z-20 text-white text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Zap className="w-12 h-12 mx-auto mb-8 text-neutral-300" />
          <h2 className="text-5xl md:text-7xl font-medium tracking-tight leading-[1.0] mb-8">
            Establishing the AI Hub <br/> of <span className="text-neutral-500">North India.</span>
          </h2>
          <p className="text-xl md:text-2xl text-neutral-400 font-light max-w-3xl mx-auto mb-16">
            We don't just want to build internally. We want to host major, national-level AI events and hackathons right here at BITS Pilani.
          </p>

          <div className="bg-[#0a0a0a] border border-neutral-800 p-8 rounded-2xl max-w-xl mx-auto flex items-center justify-center gap-6">
            <Users className="w-8 h-8 text-white" />
            <div className="text-left">
              <h4 className="text-2xl font-medium text-white mb-1">Proven Track Record</h4>
              <p className="text-neutral-500">We have already successfully hosted hackathons pulling participants from across North India.</p>
            </div>
          </div>
        </motion.div>
      </div>
    )
  },

  // SLIDE 6: CTA
  {
    id: "cta",
    content: (
      <div className="flex flex-col items-center justify-center h-full w-full relative z-20 text-center px-6 text-white">
         <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, ease: "easeOut" }}
         >
           <h2 className="text-6xl md:text-8xl font-medium tracking-tight text-white mb-8">
             The Next Frontier.
           </h2>
           
           <p className="text-xl md:text-2xl text-neutral-400 font-light max-w-2xl mx-auto mt-6 mb-16">
             We look forward to meeting with you upon your return to campus to formalize this collaboration.
           </p>
           
         </motion.div>
      </div>
    )
  }
];
