import React from "react";

/** Concise slide content — each "section" aligns to a screenful and is used as DOM content.
    The 3D scene picks up scroll progress and animates camera / helix accordingly.
    Factual bullets cite high-level sources in the footer of the app.
*/
export default function Presentation() {
  return (
    <>
      {/* Slide 1 - Title */}
      <section className="slide" id="slide-1" aria-label="Title slide">
        <div className="h1">SNP Genotyping — An Illustrated Primer</div>
        <div className="subtitle">From definition to practical workflows and tools</div>
        <ul className="bullets">
          <li>Single Nucleotide Polymorphisms (SNPs): single-base variations in a population.</li>
          <li>Applications: GWAS, pharmacogenomics, breeding, clinical variant detection.</li>
        </ul>
      </section>

      {/* Slide 2 - Methods */}
      <section className="slide" id="slide-2">
        <div className="h1">Common Genotyping Methods</div>
        <div className="subtitle">Choice depends on scale, cost, and discovery vs targeted genotyping</div>
        <ul className="bullets">
          <li>Microarrays / SNP chips — high throughput genotyping of known variants. (Illumina arrays)</li>
          <li>Sequencing-based (GBS, targeted panels, WGS/WES) — discovery + genotyping. (NGS-based)</li>
          <li>PCR & Sanger — targeted validation & small-scale genotyping.</li>
        </ul>
      </section>

      {/* Slide 3 - NGS SNP discovery workflow */}
      <section className="slide" id="slide-3">
        <div className="h1">NGS Workflow for SNP Discovery & Genotyping</div>
        <div className="subtitle">Typical steps (high level)</div>
        <ul className="bullets">
          <li>Sample & DNA QC → Library prep (WGS/WES/targeted/GBS) → Sequencing (choose depth).</li>
          <li>Alignment to reference (BWA, Bowtie2) → Variant calling (GATK HaplotypeCaller, FreeBayes) → VCF output.</li>
          <li>Annotation & filtering (VEP, SnpEff); validate clinically relevant variants with orthogonal assays.</li>
        </ul>
      </section>

      {/* Slide 4 - QC & best practices */}
      <section className="slide" id="slide-4">
        <div className="h1">QC & Best Practices</div>
        <div className="subtitle">Filters and validation</div>
        <ul className="bullets">
          <li>Set read depth and genotype quality thresholds; inspect allele balance for heterozygotes.</li>
          <li>Use population databases (dbSNP, gnomAD, ClinVar) for frequency and clinical context.</li>
          <li>Follow variant calling best practices, e.g., GATK workflows for recalibration & joint genotyping.</li>
        </ul>
      </section>

      {/* Slide 5 - Tools & resources */}
      <section className="slide" id="slide-5">
        <div className="h1">Tools & Databases</div>
        <div className="subtitle">Commonly used software & references</div>
        <ul className="bullets">
          <li>Alignment: BWA, Bowtie2 • Calling: GATK, FreeBayes • Manipulation: SAMtools, BCFtools</li>
          <li>Annotation: SnpEff, VEP • Databases: dbSNP, ClinVar, gnomAD</li>
          <li>Illumina/Thermo Fisher vendor resources for genotyping platforms & arrays.</li>
        </ul>
      </section>

      {/* Slide 6 - Applications */}
      <section className="slide" id="slide-6">
        <div className="h1">Applications & Next Steps</div>
        <div className="subtitle">Where SNP genotyping is used</div>
        <ul className="bullets">
          <li>GWAS and complex trait mapping • pharmacogenomics • breeding programs • clinical diagnostics</li>
          <li>Next steps: practice with small pipelines (GATK best-practices), experiment with genotype calls in real VCFs.</li>
        </ul>
      </section>
    </>
  );
}
