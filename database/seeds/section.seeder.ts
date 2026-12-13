import { concat, defer, lastValueFrom } from 'rxjs';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { DataSource, type QueryDeepPartialEntity } from 'typeorm';
import { Section, SectionPoint } from '../../src/section/section.entity.js';

type SectionData = { section: string; slug: string; points: string[] }

export default class SectionSeeder implements Seeder {
  private data: SectionData[] = [{
    section: "EXPERTISE",
    slug: "expertise",
    points: [
      "21+ years in Software Engineering",
      "16 years in Full-Stack Web Development",
      "11 years in Technical Leadership & Software Architecture",
      "9 years in Mobile (RN & Native) Development",
      "5 years in Database Engineering & Data Analytics",
      "4 years of commercial C/C++ Development",
      "3.5 years in Blockchain Development"
    ]
  }, {
    section: "TECHNICAL EXPERTISE",
    slug: "tech-stacks",
    points: [
      "Systems: C/C++, C++11/14/17, STL, Boost.Asio, Win32 API, NT Native API, COM, MFC, multithreading, IPC, gRPC.",
      "Embedded & Firmware: Embedded C/C++, Arduino, AVR/ATmega, UART, SPI, PWM, hardware interrupts, PCB design (independent projects).",
      "Frontend: React, Angular, Next.js, TypeScript, JavaScript, TanStack, Zustand, Jotai, SWR.",
      "Backend: Node.js, Express.js, AdonisJS, MERN/MEAN, REST APIs, WebSocket, microservices.",
      "Mobile & Native: React Native, Objective-C, Swift, Java, Native Modules, WebAssembly.",
      "Data: PostgreSQL, MySQL, MS SQL Server, Oracle, MongoDB, Redis.",
      "Security: Endpoint Security, FIDO2, WebAuthn, OAuth 2.0.",
      "Quality & Delivery: GoogleTest, Jest, Cypress, SonarQube, AWS, Docker, CI/CD, AI-assisted development."
    ]
  }, {
    section: "ARCHITECTURE",
    slug: "architecture",
    points: [
      "I design modular, extensible architectures using OOP, FP, SOLID and GoF patterns.",
      "My expertise includes high-load optimization, legacy modernization, complex integrations and custom library development.",
      "I select technologies based on business objectives, engineering constraints and long-term maintainability."
    ]
  }, {
    section: "ENGINEERING IMPACT",
    slug: "engineering-impact",
    points: [
      "Architected a native C++ Windows security agent from scratch.",
      "Increased unit test coverage from 5-10% to 50%.",
      "Resolved complex WebAuthn challenges through Chromium source code analysis.",
      "Led up to 6 developers and coordinated 3 concurrent projects.",
      "Built a client-ready engineering team through mentorship."
    ]
  }, {
    section: "LEADERSHIP",
    slug: "leadership",
    points: [
      "I believe a Technical Lead should remain an engineer.",
      "I stay close to the code, validate architectural decisions through implementation and develop teams through mentorship, code reviews and knowledge sharing.",
      "Team growth is fundamental to my leadership philosophy."
    ]
  }, {
    section: "I OFFER",
    slug: "offer",
    points: [
      "Tech consultant/senior developer at Your project (hourly, remote) - from $35 / hour",
      "Tech consultations, code review, code audit (hourly, remote) - from $35 / hour",
      "Team mentorship, education, standups (hourly, remote) - from $35 / hour"
    ]
  }]

  private async seedSection(dataSource: DataSource, section: SectionData, id: number): Promise<void> {    
    const section_repo = dataSource.getRepository(Section);

    await section_repo.upsert({
      id,
      title: section.section,
      slug: section.slug,
    }, ["id"]);

    const point_repo = dataSource.getRepository(SectionPoint);
    const fk: QueryDeepPartialEntity<SectionPoint> = { section: { id }};

    await point_repo.upsert(section.points.map((point, idx) => ({
      id: idx + 20 * id,
      content: point,
      ...fk
    })), ["id"]);
  }

  public async run(dataSource: DataSource, _: SeederFactoryManager): Promise<any> {
    const cleanupObservables = [SectionPoint, Section].map(model => defer(async () =>
      dataSource.getRepository(model).deleteAll()
    ))

    const seedObservables = this.data.map((section, index) => defer(async () =>
      this.seedSection(dataSource, section, index + 1)
    ))
    
    await lastValueFrom(concat(...cleanupObservables))    
    await lastValueFrom(concat(...seedObservables))    
  }
}