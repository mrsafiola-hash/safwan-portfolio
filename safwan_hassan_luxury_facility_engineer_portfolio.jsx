// Portfolio Images Loaded From Imgur URLs

export default function SafwanPortfolio() {
  const expertise = [
    "Hard Facility Management",
    "Soft Facility Management",
    "Preventive Maintenance",
    "Corrective Maintenance",
    "CMMS Operations",
    "HVAC & MEP Coordination",
    "Asset Lifecycle Management",
    "Retail Expansion",
    "Construction Execution",
    "Vendor & Contractor Management",
    "Municipality Coordination",
    "Operational Readiness",
  ];

  const certificates = [
    "https://i.imgur.com/V3GhqtD.jpeg",
    "https://i.imgur.com/Y9gf8o0.jpeg",
    "https://i.imgur.com/6hJk8Fa.jpeg",
    "https://i.imgur.com/lLYCf0d.jpeg",
  ];

  const cmmsSystems = [
    "Preventive Maintenance Scheduling",
    "Corrective Maintenance Tracking",
    "Asset Lifecycle Monitoring",
    "Maintenance Request Workflow",
    "Vendor & Contractor Coordination",
    "Operational Reporting & Follow-up",
  ];

  const projects = [
    {
      title: "Heart Center CBAHI Compliance",
      category: "Healthcare Facility",
      description:
        "Execution and facility preparation for healthcare compliance requirements based on CBAHI standards including construction follow-up, authority coordination, and operational readiness.",
      stats: "CBAHI Compliance • Healthcare Facility • Operational Readiness",
      images: [
        "https://i.imgur.com/T68W91v.jpeg",
        "https://i.imgur.com/HYVRaAT.jpeg",
        "https://i.imgur.com/xO5xTVt.jpeg",
      ],
    },
    {
      title: "Aani & Dani Chocolate Factory",
      category: "Industrial Project",
      description:
        "Construction execution and project management for chocolate factory development including MEP coordination, contractor supervision, and execution follow-up.",
      stats: "Industrial Facility • MEP Coordination • Site Execution",
      images: [
        "https://i.imgur.com/Aszcfo5.jpeg",
        "https://i.imgur.com/2ZeDLeK.jpeg",
        "https://i.imgur.com/BrVLuV4.jpeg",
      ],
    },
    {
      title: "Retail Branch Expansion",
      category: "Retail Development",
      description:
        "Managing branch construction, retail expansion, authority coordination, and operational readiness across multiple cities in Saudi Arabia.",
      stats: "Retail Expansion • Premium Finishing • Branch Operations",
      images: [
        "https://i.imgur.com/tscjMt7.jpeg",
        "https://i.imgur.com/ExGa4Tc.jpeg",
        "https://i.imgur.com/hrEMbI4.jpeg",
      ],
    },
    {
      title: "Nationwide Maintenance Operations",
      category: "Hard & Soft Facility Management",
      description:
        "Leading maintenance operations for retail branches across Saudi Arabia including preventive maintenance, corrective maintenance, contractor management, asset tracking, and operational continuity.",
      stats: "Hard & Soft FM • CMMS • Nationwide Operations",
      images: [
        "https://i.imgur.com/WwneuM8.jpeg",
        "https://i.imgur.com/nfpxAM6.jpeg",
        "https://i.imgur.com/7IOLgXg.jpeg",
      ],
    },
  ];

  return (
    <div className="bg-[#050505] text-white min-h-screen overflow-x-hidden">
      <section className="relative min-h-screen overflow-hidden bg-[#050505] border-b border-zinc-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://i.imgur.com/2ZeDLeK.jpeg"
            alt="Background"
            className="w-full h-full object-cover opacity-10 scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-br from-black via-black/90 to-black"></div>

          <div className="absolute top-[-180px] right-[-120px] w-[620px] h-[620px] rounded-full border border-yellow-500/10"></div>
          <div className="absolute bottom-[-200px] left-[-140px] w-[520px] h-[520px] rounded-full border border-zinc-800"></div>
        </div>

        <div className="relative z-10 max-w-[1750px] mx-auto px-6 py-10 min-h-screen flex items-center">
          <div className="grid lg:grid-cols-2 gap-0 items-center w-full">
            <div className="relative min-h-[920px] flex items-center justify-center lg:justify-start">
              <div className="absolute top-10 left-0 bg-yellow-500 text-black px-8 py-4 rounded-r-[30px] shadow-2xl z-30">
                <p className="uppercase tracking-[0.45em] text-[11px] font-black">
                  Editorial Engineering Portfolio
                </p>
              </div>

              <div className="absolute left-12 top-44 w-[180px] h-[180px] rounded-full border border-yellow-500/20"></div>

              <div className="relative z-10 max-w-[620px] w-full">
                <div className="absolute -inset-6 rounded-[50px] border border-zinc-800"></div>

                <img
                  src="https://i.imgur.com/0IUAb1Y.jpeg"
                  alt="Safwan Hassan"
                  className="relative z-10 w-full h-[860px] object-cover rounded-[50px] shadow-[0_0_120px_rgba(0,0,0,0.95)]"
                />
              </div>

              <div className="absolute bottom-20 left-0 lg:left-8 bg-zinc-950/95 border border-zinc-800 rounded-[38px] p-8 w-[300px] shadow-[0_0_70px_rgba(0,0,0,0.7)] z-20">
                <p className="uppercase tracking-[0.35em] text-yellow-400 text-[10px] mb-5">
                  Operations Leadership
                </p>

                <h3 className="text-4xl font-black leading-[1] mb-5">
                  Hard & Soft Facility Management.
                </h3>

                <p className="text-zinc-400 text-sm leading-8">
                  Nationwide maintenance operations, CMMS systems, retail expansion, construction execution, and operational engineering leadership.
                </p>
              </div>

              <div className="absolute top-36 right-0 lg:right-8 bg-[#f4efe4] text-black rounded-[34px] p-8 w-[260px] rotate-[-6deg] shadow-[0_30px_100px_rgba(0,0,0,0.6)] z-20">
                <p className="uppercase tracking-[0.35em] text-[10px] text-black/50 mb-5">
                  Experience
                </p>

                <h4 className="text-8xl font-black leading-none mb-4">8+</h4>

                <p className="uppercase tracking-[0.2em] text-xs leading-6 text-black/60">
                  Years Delivering Engineering Execution Across Saudi Arabia.
                </p>
              </div>
            </div>

            <div className="relative lg:-ml-16 z-20 pt-10 lg:pt-0">
              <div className="relative bg-[#f5f1e8] text-black rounded-[54px] p-10 lg:p-16 shadow-[0_0_120px_rgba(0,0,0,0.8)] overflow-hidden">
                <div className="absolute top-[-120px] right-[-120px] w-[320px] h-[320px] rounded-full border border-black/10"></div>

                <div className="relative z-10">
                  <div className="flex items-center gap-5 mb-10">
                    <div className="w-20 h-[2px] bg-black"></div>
                    <p className="uppercase tracking-[0.45em] text-xs text-black/50">
                      Executive Facility Engineer
                    </p>
                  </div>

                  <h1 className="text-[90px] lg:text-[150px] font-black uppercase leading-[0.82] tracking-[-0.08em]">
                    Safwan
                    <br />
                    Hassan
                  </h1>

                  <div className="absolute top-16 right-16 hidden xl:flex items-center gap-3 bg-white/70 backdrop-blur-xl border border-black/10 px-5 py-3 rounded-full shadow-xl">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <p className="uppercase tracking-[0.35em] text-[10px] text-black/60 font-bold">
                      Saudi Arabia Operations
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5 mt-12 mb-14">
                    <div className="bg-black text-white rounded-[30px] p-7 shadow-2xl">
                      <p className="uppercase tracking-[0.3em] text-[10px] text-yellow-400 mb-4">
                        Operations
                      </p>

                      <h4 className="text-5xl font-black">KSA</h4>

                      <p className="text-zinc-400 mt-4 text-sm leading-7">
                        Nationwide Facility Operations & Maintenance Leadership.
                      </p>
                    </div>

                    <div className="bg-yellow-500 text-black rounded-[30px] p-7 shadow-2xl mt-10">
                      <p className="uppercase tracking-[0.3em] text-[10px] text-black/60 mb-4">
                        Systems
                      </p>

                      <h4 className="text-5xl font-black">CMMS</h4>

                      <p className="mt-4 text-sm leading-7 text-black/70">
                        Preventive & Corrective Maintenance Workflow Management.
                      </p>
                    </div>
                  </div>

                  <div className="relative mb-10">
                    <div className="absolute -left-6 top-0 w-[3px] h-full bg-yellow-500 rounded-full"></div>

                    <h2 className="text-4xl lg:text-6xl font-light leading-[1.05] max-w-4xl">
                    Engineering Excellence.
                    <br />
                    Executive Impact.
                    </h2>
                  </div>

                  <p className="text-black/70 text-xl leading-10 max-w-3xl mb-12">
                    Executive Facility Engineer specialized in retail expansion, hard & soft facility management, healthcare compliance projects, construction execution, CMMS workflows, MEP coordination, and nationwide maintenance operations.
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-10">
                    <div className="bg-black text-white rounded-[24px] p-5 shadow-xl rotate-[-3deg]">
                      <p className="text-5xl font-black leading-none">40+</p>
                      <p className="uppercase tracking-[0.2em] text-[10px] text-zinc-500 mt-3 leading-5">
                        Branches Supported
                      </p>
                    </div>

                    <div className="bg-yellow-500 text-black rounded-[24px] p-5 shadow-xl translate-y-6">
                      <p className="text-5xl font-black leading-none">FM</p>
                      <p className="uppercase tracking-[0.2em] text-[10px] mt-3 leading-5 text-black/70">
                        Hard & Soft Operations
                      </p>
                    </div>

                    <div className="bg-white rounded-[24px] p-5 shadow-xl rotate-[3deg] border border-black/10">
                      <p className="text-5xl font-black leading-none">24/7</p>
                      <p className="uppercase tracking-[0.2em] text-[10px] text-black/50 mt-3 leading-5">
                        Maintenance Response
                      </p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {expertise.slice(0, 6).map((item, index) => (
                      <div
                        key={item}
                        className={`rounded-[24px] p-5 border border-black/10 shadow-lg ${
                          index % 2 === 0 ? 'bg-white' : 'bg-zinc-100'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-black/40 text-xs uppercase tracking-[0.25em]">
                            0{index + 1}
                          </span>

                          <div className="w-10 h-[1px] bg-black/20"></div>
                        </div>

                        <p className="uppercase tracking-[0.14em] text-sm leading-7 font-medium">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="mb-20">
          <p className="uppercase tracking-[0.4em] text-yellow-500 text-sm mb-6">
            Featured Projects
          </p>

          <h3 className="text-5xl lg:text-7xl font-black leading-tight max-w-4xl">
            Engineering Execution with Operational Impact.
          </h3>
        </div>

        <div className="space-y-20">
          <div className="grid md:grid-cols-4 gap-6 mb-10">
            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
              <p className="text-yellow-500 text-sm uppercase tracking-[0.25em] mb-3">Experience</p>
              <h4 className="text-4xl font-black">8+</h4>
              <p className="text-zinc-400 mt-2">Years in Engineering Operations</p>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
              <p className="text-yellow-500 text-sm uppercase tracking-[0.25em] mb-3">Projects</p>
              <h4 className="text-4xl font-black">Multi</h4>
              <p className="text-zinc-400 mt-2">Retail & Healthcare Facilities</p>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
              <p className="text-yellow-500 text-sm uppercase tracking-[0.25em] mb-3">Operations</p>
              <h4 className="text-4xl font-black">KSA</h4>
              <p className="text-zinc-400 mt-2">Nationwide Maintenance Coverage</p>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
              <p className="text-yellow-500 text-sm uppercase tracking-[0.25em] mb-3">Systems</p>
              <h4 className="text-4xl font-black">CMMS</h4>
              <p className="text-zinc-400 mt-2">Maintenance Workflow Management</p>
            </div>
          </div>
          {projects.map((project) => (
            <div
              key={project.title}
              className="grid lg:grid-cols-2 gap-10 bg-gradient-to-br from-zinc-950 to-black border border-zinc-800 rounded-[40px] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.6)] hover:border-yellow-500/40 transition duration-500"
            >
              <div className="grid grid-cols-1 gap-3 p-4 bg-black">
                <div className="overflow-hidden rounded-[28px]">
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full h-[340px] object-cover hover:scale-110 transition duration-1000"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="overflow-hidden rounded-[24px]">
                    <img
                      src={project.images[1]}
                      alt={project.title}
                      className="w-full h-[170px] object-cover hover:scale-110 transition duration-1000"
                    />
                  </div>

                  <div className="overflow-hidden rounded-[24px]">
                    <img
                      src={project.images[2]}
                      alt={project.title}
                      className="w-full h-[170px] object-cover hover:scale-110 transition duration-1000"
                    />
                  </div>
                </div>
              </div>

              <div className="p-10 lg:p-14 flex flex-col justify-center">
                <p className="uppercase tracking-[0.3em] text-yellow-500 text-sm mb-4">
                  {project.category}
                </p>

                <h4 className="text-4xl font-black leading-tight mb-6">
                  {project.title}
                </h4>

                <p className="text-zinc-400 text-lg leading-9 mb-8">
                  {project.description}
                </p>

                <div className="border border-zinc-700 rounded-2xl px-5 py-4 text-zinc-300 text-sm w-fit">
                  {project.stats}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-28 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="bg-gradient-to-br from-zinc-950 to-black border border-zinc-800 rounded-[40px] p-10 lg:p-14 shadow-2xl">
            <p className="uppercase tracking-[0.35em] text-yellow-500 text-sm mb-6">
              CMMS Operations
            </p>

            <h3 className="text-5xl font-black leading-tight mb-8">
              Maintenance Systems & Operational Workflows
            </h3>

            <p className="text-zinc-400 text-lg leading-9 mb-10">
              Experienced in handling maintenance workflows, preventive maintenance scheduling, corrective maintenance operations, asset monitoring, contractor coordination, and engineering reporting through structured CMMS operational systems.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              {cmmsSystems.map((item) => (
                <div
                  key={item}
                  className="border border-zinc-700 bg-black/40 rounded-2xl px-5 py-4 text-zinc-300"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[40px] border border-zinc-800 shadow-2xl bg-black">
            <img
              src="https://i.imgur.com/ByHdPqm.jpeg"
              alt="CMMS"
              className="w-full h-full object-cover hover:scale-105 transition duration-1000"
            />
          </div>
        </div>
      </section>

      <section className="py-32 bg-zinc-950 border-y border-zinc-800 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14">
          <div className="bg-black border border-zinc-800 rounded-[40px] p-12">
            <p className="uppercase tracking-[0.4em] text-yellow-500 text-sm mb-6">
              Maintenance Operations
            </p>

            <h3 className="text-5xl font-black leading-tight mb-8">
              Hard & Soft Facility Management
            </h3>

            <p className="text-zinc-400 text-lg leading-9">
              Managing nationwide maintenance operations for Aani & Dani branches including preventive and corrective maintenance, HVAC coordination, civil maintenance, MEP systems follow-up, contractor supervision, asset management, emergency maintenance handling, and CMMS operational workflows.
            </p>
          </div>

          <div className="bg-black border border-zinc-800 rounded-[40px] p-12">
            <p className="uppercase tracking-[0.4em] text-yellow-500 text-sm mb-6">
              Executive Snapshot
            </p>

            <div className="space-y-10">
              <div>
                <h4 className="text-2xl font-bold mb-3">
                  Multi-Branch Operations
                </h4>
                <p className="text-zinc-400 leading-8">
                  Supporting operational continuity across retail branches throughout Saudi Arabia.
                </p>
              </div>

              <div>
                <h4 className="text-2xl font-bold mb-3">
                  Construction & Expansion
                </h4>
                <p className="text-zinc-400 leading-8">
                  Site execution, branch expansion, contractor coordination, and project supervision.
                </p>
              </div>

              <div>
                <h4 className="text-2xl font-bold mb-3">
                  CMMS & Maintenance Systems
                </h4>
                <p className="text-zinc-400 leading-8">
                  Managing maintenance tracking, workflows, operational reporting, and preventive maintenance systems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="uppercase tracking-[0.4em] text-yellow-500 text-sm mb-6">
            Certifications
          </p>

          <h3 className="text-5xl font-black leading-tight mb-14">
            Professional Certifications & Engineering Development
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {certificates.map((certificate, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[30px] border border-zinc-800 bg-zinc-950"
              >
                <img
                  src={certificate}
                  alt="Certificate"
                  className="w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.4em] text-yellow-500 text-sm mb-6">
            Contact
          </p>

          <h3 className="text-6xl font-black mb-10 leading-tight">
            Ready for Engineering Leadership Opportunities.
          </h3>

          <div className="space-y-5 text-xl text-zinc-300">
            <p>0580401900</p>
            <p>ENG.SAFWAN@AOL.COM</p>
            <p>Riyadh / Jeddah</p>
          </div>
        </div>
      </section>
    </div>
  );
}
