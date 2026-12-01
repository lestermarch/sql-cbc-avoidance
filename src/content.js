export const reviewed = '1 December 2026';

export const sources = {
  tls: {
    title: 'TLS 1.3 support for SQL Server and Azure SQL',
    publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/sql/relational-databases/security/networking/tls-1-3',
    note: 'Product, operating system and driver requirements for TLS 1.3.'
  },
  tds: {
    title: 'TDS 8.0 and strict connection encryption',
    publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/sql/relational-databases/security/networking/tds-8',
    note: 'Strict encryption is not the same as requiring TLS 1.3.'
  },
  configuration: {
    title: 'Azure SQL Database modifiable configuration',
    publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/azure/azure-sql/database/modifiable-configuration-reference',
    note: 'Check the currently supported minimum TLS setting; protocol support is not the same as server-side enforcement.'
  },
  tde: {
    title: 'Transparent data encryption for Azure SQL',
    publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/azure/azure-sql/database/transparent-data-encryption-tde-overview',
    note: 'Documents AES-256-CBC for service-managed TDE, its offline threat model, and customer-managed key protection.'
  },
  tdeKey: {
    title: 'CREATE DATABASE ENCRYPTION KEY',
    publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/sql/t-sql/statements/create-database-encryption-key-transact-sql',
    note: 'SQL Server selects the supported algorithm/key size, not an arbitrary CBC/GCM mode.'
  },
  ae: {
    title: 'Always Encrypted cryptography',
    publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/sql/relational-databases/security/encryption/always-encrypted-cryptography',
    note: 'Documents AEAD_AES_256_CBC_HMAC_SHA_256, encrypt-then-MAC, and randomized versus deterministic encryption.'
  },
  oracle: {
    title: 'Timing vulnerabilities with CBC-mode decryption',
    publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/dotnet/standard/security/vulnerabilities-cbc-mode',
    note: 'Explains padding oracles, ciphertext integrity, and why TLS alone may not protect unsafe application decryption.'
  },
  security: {
    title: 'Azure SQL security capabilities',
    publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/azure/azure-sql/database/security-overview',
    note: 'Network controls, Entra authentication, least privilege, encryption, auditing and threat protection.'
  },
  ncsc: {
    title: 'Using TLS to protect data',
    publisher: 'UK National Cyber Security Centre',
    url: 'https://www.ncsc.gov.uk/guidance/using-tls-to-protect-data',
    note: 'Prefers modern TLS profiles and AES-GCM; retains an explicit TLS 1.2 CBC compatibility profile. This is TLS guidance, not approval of a particular TDE implementation.'
  },
  govuk: {
    title: 'Securing information in your service',
    publisher: 'GOV.UK Service Manual',
    url: 'https://www.gov.uk/service-manual/technology/securing-your-information',
    note: 'For OFFICIAL information: proportionate controls, risk assessment and organisational risk ownership. SECRET and TOP SECRET require specialist advice.'
  },
  nist: {
    title: 'SP 800-38A: Block cipher modes of operation',
    publisher: 'US National Institute of Standards and Technology',
    url: 'https://csrc.nist.gov/pubs/sp/800/38/a/final',
    note: 'Includes CBC as a confidentiality mode. A standardised mode is not proof that every construction or implementation is secure.'
  }
};

export const chapters = [
  {
    id: 'answer', label: 'The answer', eyebrow: 'CONTEXT BEFORE CONCLUSIONS',
    lead: 'One mode. Different layers.', accent: 'Very different risks.',
    strapline: ['CBC is not a verdict.', 'The construction matters.'],
    heading: 'START WITH THE RIGHT QUESTION', diagram: 'overview',
    scenes: [
      {
        id: 'context', title: 'CBC present does not mean SQL broken', icon: 'layers',
        kicker: 'SEPARATE THE ENCRYPTION LAYERS',
        summary: 'Network connections, database files and encrypted columns solve different problems.',
        detail: 'CBC is a block cipher mode, not a vulnerability by itself. Whether it creates an exploitable risk depends on how ciphertext is authenticated, how IVs are handled, what an attacker can change, and what the decryptor reveals. A scanner string is a starting point, not a complete risk assessment.',
        takeaway: 'Ask where CBC is used, how it is protected, and who can reach it.',
        caption: 'Three encryption layers. Three threat models. Do not treat them as one finding.',
        sources: ['tde', 'ae', 'oracle']
      },
      {
        id: 'avoidance', title: 'Remove it where you can', icon: 'route',
        kicker: 'NO UNIVERSAL CBC-OFF SWITCH',
        summary: 'CBC can be excluded from a network connection. Native SQL encryption has different constraints.',
        detail: 'Use TLS 1.3 or restrict TLS 1.2 to appropriate AES-GCM cipher suites to avoid CBC on a connection. Azure SQL TDE and Always Encrypted do not expose a documented CBC-to-GCM switch. Removing CBC from one layer does not prove that the entire managed service is CBC-free.',
        takeaway: 'Be precise: CBC-free transport is not a CBC-free platform.',
        caption: 'Transport can avoid CBC. Native data encryption has platform-defined constructions.',
        sources: ['tls', 'tde', 'ae', 'configuration']
      },
      {
        id: 'position', title: 'Retain protection. Reduce exposure.', icon: 'shield',
        kicker: 'A PROPORTIONATE CUSTOMER POSITION',
        summary: 'Modernise TLS, retain TDE, protect sensitive columns and assess the residual risk.',
        detail: 'Do not disable TDE merely to clear a CBC finding: that removes an established at-rest protection without demonstrating a safer system. Use authenticated column encryption when the threat warrants it, layer network and identity controls, and document the exact policy and risk acceptance. No blanket public GOV.UK or NCSC ban on every CBC use was identified in the cited guidance.',
        takeaway: 'Optimise for meaningful protection, not the absence of an acronym.',
        caption: 'Reduce the attack surface without dismantling the protections already in place.',
        sources: ['tde', 'ae', 'ncsc', 'govuk']
      }
    ]
  },
  {
    id: 'layers', label: 'The layers', eyebrow: 'WHERE CBC ACTUALLY LIVES',
    lead: 'Same database.', accent: 'Different boundaries.',
    strapline: ['Follow the data.', 'Name the protection.'],
    heading: 'FIVE PLACES TO DISTINGUISH', diagram: 'layers',
    scenes: [
      {
        id: 'transport', title: 'In transit: TLS', icon: 'network',
        kicker: 'CBC CAN BE AVOIDED ON THE CONNECTION',
        summary: 'TLS 1.3 excludes CBC. TLS 1.2 needs an appropriate GCM-only cipher policy.',
        detail: 'Require compatible clients, drivers, operating systems and endpoints. TLS 1.2 by itself does not exclude CBC. Encrypt=Strict selects TDS 8.0, which can also use TLS 1.2; it does not guarantee TLS 1.3. Check current product-specific enforcement settings and verify the protocol and cipher actually negotiated.',
        takeaway: 'Support, preference and enforced minimum are three different things.',
        caption: 'Client to SQL: select a modern TLS profile and validate the negotiated connection.',
        sources: ['tls', 'tds', 'configuration', 'ncsc']
      },
      {
        id: 'azure-tde', title: 'At rest: Azure SQL TDE', icon: 'database',
        kicker: 'NATIVE MODE IS NOT CUSTOMER-SELECTABLE',
        summary: 'Microsoft documents AES-256-CBC for service-managed TDE. No GCM switch is documented.',
        detail: 'TDE encrypts database storage, transaction logs and associated backups to protect against malicious offline access. Customer-managed keys protect the database encryption key and improve control over rotation, access and revocation. They do not change the underlying database encryption mode. TDE does not stop a permitted SQL query from returning plaintext.',
        takeaway: 'Keep TDE. Strengthen key governance without claiming a mode change.',
        caption: 'TDE protects files at rest; the SQL engine decrypts pages for authorised processing.',
        sources: ['tde', 'security']
      },
      {
        id: 'server-tde', title: 'At rest: SQL Server TDE', icon: 'server',
        kicker: 'KEY SIZE IS NOT CIPHER MODE',
        summary: 'AES_256 chooses the supported algorithm and key size, not AES-GCM.',
        detail: 'Native SQL Server TDE has no documented customer-selectable CBC/GCM mode switch. The database encryption key syntax selects supported algorithms such as AES_256. Confirm implementation and assurance requirements for the exact release with Microsoft; Azure SQL and self-managed SQL Server are not interchangeable control surfaces.',
        takeaway: 'Do not infer a GCM option from the presence of AES-256.',
        caption: 'Self-managed does not mean every cryptographic mode is configurable.',
        sources: ['tdeKey', 'tde']
      },
      {
        id: 'always-encrypted', title: 'In columns: Always Encrypted', icon: 'lock',
        kicker: 'CBC WITH AUTHENTICATION IS DIFFERENT',
        summary: 'AES-256-CBC plus HMAC-SHA-256 in an encrypt-then-MAC construction.',
        detail: 'The documented scheme is AEAD_AES_256_CBC_HMAC_SHA_256, with separately derived encryption, MAC and IV keys. This is not bare CBC. Prefer randomized encryption where the required operations allow it; deterministic encryption reveals equality and can expose patterns in low-cardinality data. Secure enclaves expand operations but do not switch the scheme to GCM.',
        takeaway: 'Assess the authenticated construction, not just CBC in the name.',
        caption: 'Authenticate ciphertext and IV before decryption: tampered messages should be rejected.',
        sources: ['ae', 'oracle']
      },
      {
        id: 'application', title: 'Before SQL: application encryption', icon: 'code',
        kicker: 'AN OPTION FOR SELECTED SENSITIVE FIELDS',
        summary: 'Encrypt with a proven AES-GCM library before SQL receives the value.',
        detail: 'Application-side authenticated encryption can avoid CBC for selected data and keep keys outside the database trust boundary. It adds responsibility for nonce uniqueness, key lifecycle, rotation, query limitations and recovery. It does not remove any CBC used underneath by TDE or platform internals. Do not invent a custom cryptographic protocol.',
        takeaway: 'Independent field protection is not proof of a CBC-free service.',
        caption: 'The application encrypts; SQL stores opaque ciphertext. Keys remain separately controlled.',
        sources: ['oracle', 'security']
      }
    ]
  },
  {
    id: 'risk', label: 'The real risk', eyebrow: 'THE ATTACK NEEDS A PATH',
    lead: 'Not a broken AES key.', accent: 'A revealing decryptor.',
    strapline: ['Can ciphertext be changed?', 'What happens next?'],
    heading: 'UNDERSTAND THE FAILURE MODE', diagram: 'oracle',
    scenes: [
      {
        id: 'oracle', title: 'The padding-oracle problem', icon: 'activity',
        kicker: 'MODIFY. SUBMIT. OBSERVE. REPEAT.',
        summary: 'Errors or timing can reveal whether altered ciphertext had valid padding.',
        detail: 'An attacker who can repeatedly submit modified ciphertext and distinguish padding-related outcomes may recover plaintext without knowing the encryption key. The tell can be an error, timing, or other application behaviour. Possessing an encrypted database file alone does not automatically provide that interactive oracle.',
        takeaway: 'Identify the attacker-controlled input and the observable response.',
        caption: 'The weakness is feedback from decryption, not a simple brute-force break of AES.',
        sources: ['oracle']
      },
      {
        id: 'authentication', title: 'Authenticate before decrypting', icon: 'shield',
        kicker: 'BLOCK THE PATH, NOT JUST THE ERROR MESSAGE',
        summary: 'A valid MAC rejects modified ciphertext before unsafe padding processing.',
        detail: 'Use a reviewed authenticated encryption scheme. For padded CBC, Microsoft recommends authenticating ciphertext before decrypting, with appropriate key separation and constant-time verification. Hiding an error string alone may leave a timing signal. Always Encrypted documents an encrypt-then-MAC design; do not assume TDE has that same construction.',
        takeaway: 'Encryption provides secrecy. Authentication detects modification.',
        caption: 'An authentication gate rejects tampering before the decryptor becomes an oracle.',
        sources: ['oracle', 'ae']
      },
      {
        id: 'assessment', title: 'A finding needs a threat model', icon: 'search',
        kicker: 'PRESENCE IS NOT EXPLOITABILITY',
        summary: 'Name the feature, build, padding, authentication and reachable attack path.',
        detail: 'CBC also needs appropriate IV handling and does not inherently provide integrity. Older TLS CBC constructions have protocol-specific risks. Assess these separately from offline TDE and authenticated column encryption. Do not transfer a generic CBC warning into a claim of a demonstrated SQL vulnerability, or assume network TLS fixes unsafe application decryption.',
        takeaway: 'A credible finding explains prerequisites, impact and a specific remedy.',
        caption: 'Feature + construction + exposure + observable behaviour = an actionable assessment.',
        sources: ['oracle', 'tde', 'ae', 'ncsc']
      }
    ]
  },
  {
    id: 'controls', label: 'SQL controls', eyebrow: 'CHANGE THE CONTROL THAT CHANGES THE RISK',
    lead: 'Stronger protection.', accent: 'Not cosmetic changes.',
    strapline: ['Keep the useful layers.', 'Know their limits.'],
    heading: 'WHAT THE SQL PLATFORM CAN DO', diagram: 'controls',
    scenes: [
      {
        id: 'connection', title: 'Harden the actual connection', icon: 'network',
        kicker: 'MODERN TLS + REAL CERTIFICATE VALIDATION',
        summary: 'Prefer TLS 1.3 or suitable TLS 1.2 GCM suites. Validate identity, not just encryption.',
        detail: 'Use strict connection encryption with compatible drivers. Otherwise require encryption and validate the server certificate, for example Encrypt=True and TrustServerCertificate=False for supported Microsoft drivers. Never assume a valid TLS version means GCM, or that Encrypt=Strict means TLS 1.3. Azure SQL PaaS does not expose every self-managed OS cipher-policy control.',
        takeaway: 'Check the negotiated result on every relevant client path.',
        caption: 'A private connection still needs encryption and certificate validation.',
        sources: ['security', 'tls', 'tds', 'configuration']
      },
      {
        id: 'keys', title: 'Protect and govern keys', icon: 'key',
        kicker: 'KEY MANAGEMENT IS NOT MODE REPLACEMENT',
        summary: 'Use least-privilege key access, rotation, recovery and HSM protection where justified.',
        detail: 'Customer-managed TDE keys support independent access control, revocation, rotation and auditing. Keep recovery and availability requirements in view. An HSM, longer key, or rotation schedule does not turn CBC into authenticated encryption or repair a padding oracle. Nor can a customer simply add an HMAC to native TDE pages through a configuration flag.',
        takeaway: 'Better key custody addresses key compromise, not every cipher-construction risk.',
        caption: 'The protector secures the database encryption key; it does not select a new page mode.',
        sources: ['tde', 'oracle']
      },
      {
        id: 'columns', title: 'Separate data from administrators', icon: 'lock',
        kicker: 'TARGET THE TRUST BOUNDARY',
        summary: 'Use Always Encrypted when database access must not imply access to selected plaintext.',
        detail: 'With appropriate key separation, Always Encrypted can protect selected values from database administrators who lack the keys. Standard Always Encrypted decrypts in authorised clients; secure enclaves introduce a distinct protected processing boundary. TDE alone does not enforce this separation. Choose randomized encryption where practical and understand equality leakage from deterministic encryption.',
        takeaway: 'Choose encryption by who must be excluded, not by the most reassuring label.',
        caption: 'Database permissions and decryption-key permissions are separate decisions.',
        sources: ['ae', 'security']
      }
    ]
  },
  {
    id: 'defence', label: 'Defence in depth', eyebrow: 'REDUCE THE OPPORTUNITY TO ATTACK',
    lead: 'Fewer paths in.', accent: 'Less power once inside.',
    strapline: ['Network. Identity. Evidence.', 'Complement, not replace.'],
    heading: 'LAYER THE PRACTICAL CONTROLS', diagram: 'defence',
    scenes: [
      {
        id: 'network', title: 'Restrict who can reach SQL', icon: 'network',
        kicker: 'PRIVATE WHERE PRACTICAL; RESTRICTED EVERYWHERE',
        summary: 'Use private connectivity and tightly scoped ingress instead of broad public exposure.',
        detail: 'For Azure SQL Database, use private endpoints and disable public network access where appropriate. Managed Instance and self-managed SQL have different networking controls: restrict reachable networks and ports using their supported mechanisms. A private endpoint is not a replacement for TLS, authentication or least privilege.',
        takeaway: 'Reducing reachability helps; it does not change the cryptographic construction.',
        caption: 'Network boundaries reduce exposure. Authorised connections still need other controls.',
        sources: ['security']
      },
      {
        id: 'identity', title: 'Minimise identity and data privileges', icon: 'people',
        kicker: 'STRONG IDENTITIES. SMALL BLAST RADIUS.',
        summary: 'Managed identities for apps; strong human authentication; scoped database roles.',
        detail: 'Prefer managed identities and Entra authentication where supported. Apply MFA and Conditional Access for human access, and privileged access controls for administration. Avoid routine application use of owner or administrator accounts. Azure resource roles and database permissions are distinct: review both, and separate access to encryption keys.',
        takeaway: 'An attacker with a permitted plaintext query may not need a cryptographic attack.',
        caption: 'Identity establishes who. Database permissions constrain what. Key access constrains decryption.',
        sources: ['security']
      },
      {
        id: 'operations', title: 'Prevent, detect and recover', icon: 'activity',
        kicker: 'DEFENCE IN DEPTH IS NOT A CRYPTOGRAPHIC FIX',
        summary: 'Patch, parameterize queries, audit access, alert on abuse and protect recovery paths.',
        detail: 'Use supported drivers and SQL builds, parameterized queries, SQL auditing, Defender for SQL and alerts for unusual access. Protect database exports and backups, test recovery, and monitor decryption failures where observable. Network isolation and strong identity reduce opportunity but do not adequately substitute for fixing a demonstrated padding oracle. Even TLS may not protect unsafe application decryption.',
        takeaway: 'Fix a demonstrated vulnerability directly; layer controls around it.',
        caption: 'Independent controls limit opportunity, impact and time to detection.',
        sources: ['security', 'oracle', 'tde']
      }
    ]
  },
  {
    id: 'guidance', label: 'UK guidance', eyebrow: 'WHAT THE AUTHORITATIVE GUIDANCE ACTUALLY SAYS',
    lead: 'Proportionate assurance.', accent: 'Not removal at any cost.',
    strapline: ['Prefer modern cryptography.', 'Read the applicable policy.'],
    heading: 'EVIDENCE FOR THE CUSTOMER CONVERSATION', diagram: 'guidance',
    scenes: [
      {
        id: 'ncsc', title: 'NCSC prefers GCM; CBC is not universally banned', icon: 'document',
        kicker: 'A SPECIFIC TLS COMPATIBILITY EXCEPTION',
        summary: 'The TLS guidance retains TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256 for compatibility.',
        detail: 'NCSC recommends AES-GCM where client and server support it, and its TLS 1.2 compatibility profile explicitly includes CBC when AES-GCM is not supported. It recommends modern TLS and migration towards TLS 1.3. This does not justify choosing CBC where GCM works, and it is not an approval of a particular SQL TDE implementation.',
        takeaway: 'The published profile contradicts a universal ban, not the preference for GCM.',
        caption: 'Preferred modern profiles and a limited compatibility profile are not the same recommendation.',
        sources: ['ncsc']
      },
      {
        id: 'policy', title: 'Risk ownership, not a zero-risk promise', icon: 'scale',
        kicker: 'CHECK THE EXACT REQUIREMENT',
        summary: 'GOV.UK calls for proportionate controls. Contracts and departmental rules can be stricter.',
        detail: 'The Service Manual says measures must be proportionate to risk and aiming for no information risk is unrealistic. That guidance is for OFFICIAL information; SECRET and TOP SECRET require specialist departmental advice. A contract, sector rule or local assurance standard may still prohibit a specific CBC use. NIST SP 800-38A includes CBC as a confidentiality mode, not a guarantee of implementation security.',
        takeaway: 'Ask for the actual clause, its scope and the accountable risk owner.',
        caption: 'Public guidance is evidence. The applicable contractual and departmental policy still matters.',
        sources: ['govuk', 'nist', 'ncsc']
      },
      {
        id: 'decision', title: 'A defensible customer recommendation', icon: 'check',
        kicker: 'REMOVE WHERE PRACTICAL. MITIGATE WHERE MEANINGFUL.',
        summary: 'Modernise transport. Retain TDE. Protect sensitive columns. Document residual risk.',
        detail: 'Identify the exact SQL offering, release, feature and data classification. Verify actual TLS negotiation, distinguish authenticated CBC from bare CBC, and investigate any claimed oracle. Agree compensating controls and exceptions with the risk owner against the precise policy. Do not claim that a managed SQL platform is entirely CBC-free, or that the word CBC alone proves insecurity.',
        takeaway: 'The right outcome is a safer system with evidence, not a cleaner acronym search.',
        caption: 'A measured decision: evidence, specific controls, documented ownership and periodic review.',
        sources: ['tls', 'tde', 'ae', 'oracle', 'ncsc', 'govuk']
      }
    ]
  }
];
