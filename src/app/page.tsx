import { Footer } from "@/components/layout/Footer";
import { HomeClientShell } from "@/components/layout/HomeClientShell";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { OrganizationsSection } from "@/components/sections/OrganizationsSection";
import { PersonalitiesSection } from "@/components/sections/PersonalitiesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { EXPERIENCE_DOSSIERS } from "@/data/experience";
import { portfolioData } from "@/data/portfolio";
import { PROJECTS_ARCHIVE } from "@/data/projects";
import { publicAssetExists } from "@/lib/assets";

export default function HomePage() {
  const hasProfilePhoto = publicAssetExists("/images/profile.jpg");
  const availableExperienceImages: Record<string, boolean> = Object.fromEntries(
    EXPERIENCE_DOSSIERS.map((entry) => [
      entry.id,
      publicAssetExists(entry.imagePath),
    ])
  );
  const availableProjectImages: Record<string, boolean> = Object.fromEntries(
    PROJECTS_ARCHIVE.map((entry) => [
      entry.id,
      publicAssetExists(entry.imagePath),
    ])
  );

  return (
    <HomeClientShell
      cvPath={portfolioData.profile.cvPath}
      cvFileName={portfolioData.profile.cvFileName}
      ownerName={portfolioData.profile.fullName}
    >
      <Navbar
        brandInitials={portfolioData.profile.initials}
        brandName={portfolioData.profile.fullName}
        navigation={portfolioData.navigation}
        email={portfolioData.profile.email}
        emailSubject={portfolioData.profile.emailSubject}
        emailBody={portfolioData.profile.emailBody}
        cvPath={portfolioData.profile.cvPath}
        cvFileName={portfolioData.profile.cvFileName}
        socialLinks={portfolioData.profile.socialLinks}
      />

      <main id="main-content">
        <HeroSection
          profile={portfolioData.profile}
          hero={portfolioData.hero}
        />
        <AboutSection
          profile={portfolioData.profile}
          about={portfolioData.about}
          hasProfilePhoto={hasProfilePhoto}
        />
        <ExperienceSection availableImages={availableExperienceImages} />
        <ProjectsSection availableImages={availableProjectImages} />
        <OrganizationsSection organizations={portfolioData.organizations} />
        <PersonalitiesSection personalities={portfolioData.personalities} />
        <ContactSection
          profile={portfolioData.profile}
          contact={portfolioData.contact}
        />
      </main>

      <Footer
        footer={portfolioData.footer}
        domain={portfolioData.site.domain}
      />
    </HomeClientShell>
  );
}
