export const reviewed = '1 December 2026';

export const sources = {
  tls: {
    title: 'TLS 1.3 support for SQL Server and Azure SQL', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/sql/relational-databases/security/networking/tls-1-3',
    note: 'Check the SQL, operating system and driver versions needed for TLS 1.3.'
  },
  tds: {
    title: 'TDS 8.0 and strict connection encryption', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/sql/relational-databases/security/networking/tds-8',
    note: 'Strict encryption can use TLS 1.2. It does not force TLS 1.3.'
  },
  configuration: {
    title: 'Azure SQL Database configuration settings', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/azure/azure-sql/database/modifiable-configuration-reference',
    note: 'Check which settings the managed service lets you change.'
  },
  connectivity: {
    title: 'Set Azure SQL Database networking and minimum TLS', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/azure/azure-sql/database/connectivity-settings',
    note: 'Portal steps for minimum TLS and public network access. The TLS minimum is not a cipher-suite policy.'
  },
  miTls: {
    title: 'Check minimum TLS on Azure SQL Managed Instance', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/azure/azure-sql/managed-instance/minimal-tls-version-configure',
    note: 'Managed Instance enforces TLS 1.2 or later. This does not by itself exclude CBC.'
  },
  windowsTls: {
    title: 'Set the Windows TLS cipher-suite policy', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/windows-server/security/tls/manage-tls',
    note: 'Use Group Policy to set the allowed suites. The change affects other Schannel services and takes effect after a reboot.'
  },
  tlsCheck: {
    title: 'Configure and verify SQL Server TLS', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/sql/relational-databases/security/networking/connect-with-tls-1-3',
    note: 'Windows SQL Server configuration and handshake checks. Inspect the selected TLS version and cipher, not just the record header.'
  },
  linuxTls: {
    title: 'Encrypt SQL Server connections on Linux', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/sql/linux/sql-server-linux-encrypted-connections',
    note: 'Use the instructions for your SQL Server release. Windows Group Policy does not apply to Linux.'
  },
  connectionState: {
    title: 'Read SQL connection encryption state', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/sql/relational-databases/system-dynamic-management-objects/sys-dm-exec-connections-transact-sql',
    note: 'encrypt_option reports encryption. protocol_version reports the data-access protocol, not the TLS version.'
  },
  tde: {
    title: 'Transparent data encryption for Azure SQL', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/azure/azure-sql/database/transparent-data-encryption-tde-overview',
    note: 'Documents AES-256-CBC for service-managed TDE. Customer-managed keys protect the database key; they do not change the page-encryption mode.'
  },
  tdeKey: {
    title: 'Create a SQL Server database encryption key', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/sql/t-sql/statements/create-database-encryption-key-transact-sql',
    note: 'AES_256 selects an algorithm and key size, not GCM mode.'
  },
  tdeState: {
    title: 'Check whether TDE has finished encrypting a database', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/sql/relational-databases/system-dynamic-management-objects/sys-dm-database-encryption-keys-transact-sql',
    note: 'encryption_state = 3 means encrypted. Permissions vary by SQL version and Azure service tier.'
  },
  tdeSetup: {
    title: 'Set up TDE on SQL Server', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/sql/relational-databases/security/encryption/transparent-data-encryption',
    note: 'Create and protect the required keys and certificate before enabling encryption. Back up the certificate and private key.'
  },
  ae: {
    title: 'How Always Encrypted protects data', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/sql/relational-databases/security/encryption/always-encrypted-cryptography',
    note: 'Documents CBC with HMAC authentication, and the difference between randomized and deterministic encryption.'
  },
  aeSetup: {
    title: 'Set up and test Always Encrypted', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/sql/relational-databases/security/encryption/always-encrypted-tutorial-getting-started',
    note: 'SSMS Encrypt Columns wizard, column metadata checks, and tests with and without permission to use the key.'
  },
  oracle: {
    title: 'Why unsafe CBC decryption can disclose data', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/dotnet/standard/security/vulnerabilities-cbc-mode',
    note: 'Explains padding oracles and why ciphertext must be checked for changes before decryption.'
  },
  privateLink: {
    title: 'Set up private access to Azure SQL Database', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/azure/azure-sql/database/private-endpoint-overview',
    note: 'Creating a private endpoint does not, by itself, block public access.'
  },
  security: {
    title: 'Azure SQL security controls', publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/azure/azure-sql/database/security-overview',
    note: 'Network access, Entra sign-in, database permissions, encryption, auditing and threat alerts.'
  },
  ncsc: {
    title: 'Using TLS to protect data', publisher: 'UK National Cyber Security Centre',
    url: 'https://www.ncsc.gov.uk/guidance/using-tls-to-protect-data',
    note: 'Prefers modern TLS and AES-GCM. Retains a TLS 1.2 CBC compatibility profile. This is not an approval of SQL TDE.'
  },
  govuk: {
    title: 'Securing information in your service', publisher: 'GOV.UK Service Manual',
    url: 'https://www.gov.uk/service-manual/technology/securing-your-information',
    note: 'Choose controls that match the risk. This guidance covers OFFICIAL information; seek specialist advice for SECRET and TOP SECRET.'
  },
  nist: {
    title: 'SP 800-38A: Block cipher modes', publisher: 'US National Institute of Standards and Technology',
    url: 'https://csrc.nist.gov/pubs/sp/800/38/a/final',
    note: 'Defines CBC as a confidentiality mode. That does not make every use of CBC safe.'
  }
};

const tdeSample = {
  title: 'Read-only SQL: check this database',
  code: `SELECT DB_NAME(database_id) AS database_name,
       encryption_state, key_algorithm, key_length
FROM sys.dm_database_encryption_keys
WHERE database_id = DB_ID();`,
  note: 'Run in each user database with the documented read permissions. State 3 means encrypted. Investigate other states; no row or a permission error is not proof of protection. This query does not report CBC or GCM mode.'
};

export const chapters = [
  {
    id: 'answer', label: 'Start here', eyebrow: 'YOUR SQL ENCRYPTION ACTION PLAN',
    lead: 'Keep TDE.', accent: 'Check and improve TLS.',
    strapline: ['Make the changes you control.', 'Keep proof that they work.'],
    heading: 'START WITH THESE THREE STEPS', diagram: 'overview',
    scenes: [
      {
        id: 'context', title: 'Record where CBC is used', icon: 'layers',
        kicker: 'START WITH THE FACTS',
        summary: 'Separate network encryption, database files and encrypted columns.',
        detail: 'CBC is a way of using an encryption algorithm. TLS protects connections; transparent data encryption (TDE) protects stored database files. A finding must name the affected feature. Do not treat a network scan as a report on database-file encryption.',
        owner: 'Database and application owners',
        actions: [
          'List each SQL service: SQL Server, Azure SQL Database or Azure SQL Managed Instance. Record the version where you manage it.',
          'List the applications, drivers and connection routes that reach it, including reporting, backup and administration tools.',
          'For each CBC finding, record whether it concerns TLS connections, TDE database files, Always Encrypted columns or application code.'
        ],
        verify: 'You have one inventory with a named owner and an encryption feature for each finding. Keep the original scan or report.',
        takeaway: 'Do not change encryption settings until you know which feature the finding describes.',
        caption: 'TLS protects connections. TDE protects files. Always Encrypted protects selected columns.',
        sources: ['tls', 'tde', 'ae', 'oracle']
      },
      {
        id: 'avoidance', title: 'Set the target for each feature', icon: 'route',
        kicker: 'REMOVE CBC FROM CONNECTIONS WHERE SUPPORTED',
        summary: 'Use modern TLS. Keep TDE. Do not replace authenticated column encryption just because its name includes CBC.',
        detail: 'Use TLS 1.3, or TLS 1.2 restricted to approved AES-GCM suites, on connections you control. Native TDE and Always Encrypted do not offer a documented switch from CBC to GCM. Removing CBC from a connection does not remove it from the whole service.',
        owner: 'Security lead and platform owner',
        actions: [
          'Set a connection target: TLS 1.3 where supported; otherwise TLS 1.2 with approved AES-GCM suites. Validate the server certificate.',
          'Keep TDE enabled. Review Always Encrypted as an authenticated scheme, not as bare CBC.',
          'If a product or client cannot meet the connection target, record the limit, an owner, a review date and any upgrade needed.'
        ],
        verify: 'The change plan says which connections will exclude CBC, which native features will retain it, and why.',
        takeaway: 'There is no SQL setting that removes CBC from every feature.',
        caption: 'You can exclude CBC from a connection without replacing native database encryption.',
        sources: ['tls', 'tds', 'tde', 'ae', 'ncsc']
      },
      {
        id: 'position', title: 'Test before changing production', icon: 'shield',
        kicker: 'PLAN THE CHANGE AND THE ROLLBACK',
        summary: 'Test every client, keep TDE on and agree who will approve any exception.',
        detail: 'A cipher-policy change can stop older clients connecting. Windows host policies can also affect services other than SQL. Treat the work as a planned change, not a scan-cleanup exercise. Do not switch off TDE to remove a CBC finding.',
        owner: 'Change owner and service owner',
        actions: [
          'Test the proposed settings on a non-production system with the same SQL version, drivers and network routes.',
          'Save the current configuration. Agree a maintenance window, rollback steps and the tests needed after the change.',
          'Include failover, scheduled jobs and administrator access. Ask the named risk owner to approve any exception.'
        ],
        verify: 'Each client has a recorded test result, and someone can restore the old settings if the change fails.',
        takeaway: 'Keep data protected while you improve the connection settings.',
        caption: 'Test the application, the connection and the recovery plan before production.',
        sources: ['windowsTls', 'tlsCheck', 'tde', 'govuk']
      }
    ]
  },
  {
    id: 'layers', label: 'Check SQL', eyebrow: 'CHECK EACH ENCRYPTION FEATURE',
    lead: 'Check the settings.', accent: 'Then check the result.',
    strapline: ['A setting is not proof.', 'Test a real connection.'],
    heading: 'FIVE CHECKS FOR YOUR SQL SERVICE', diagram: 'layers',
    scenes: [
      {
        id: 'transport', title: 'Check the TLS version and cipher', icon: 'network',
        kicker: 'CHECK FROM EACH APPLICATION HOST',
        summary: 'An encrypted connection can still use CBC. Record the selected cipher.',
        detail: 'TLS protects data sent between the client and SQL. TLS 1.3 excludes CBC; TLS 1.2 does not. Encrypt=Strict does not force TLS 1.3. A SQL encryption flag shows that encryption is on, not which TLS cipher was selected.',
        owner: 'Application owner and network team',
        actions: [
          'Open a new TCP connection from each real application host. Reconnect after changes; a pooled connection may still use the old settings.',
          'Use an approved network capture or TLS diagnostic that understands SQL/TDS. In the server handshake, record the selected TLS version and cipher, not just the client offer or record header.',
          'Accept TLS 1.3, or TLS 1.2 with an approved AES-GCM suite. If CBC is selected, follow Make changes before closing the finding.'
        ],
        verify: 'Keep the client, driver, SQL endpoint, time, TLS version and selected cipher for each tested route. A protocol-only scan is not enough.',
        sample: {
          title: 'Read-only SQL: check whether this connection is encrypted',
          code: `SELECT session_id, net_transport, encrypt_option
FROM sys.dm_exec_connections
WHERE session_id = @@SPID;`,
          note: 'Run through the connection being checked, with the required read permissions. TRUE confirms encryption for that connection only. It does not prove TLS 1.3 or GCM. protocol_version is not the TLS version.'
        },
        takeaway: 'Keep proof of the selected cipher, not just proof that encryption is on.',
        caption: 'Inspect the cipher selected by the server for the application connection.',
        sources: ['tls', 'tds', 'tlsCheck', 'connectionState', 'ncsc']
      },
      {
        id: 'azure-tde', title: 'Keep Azure SQL TDE enabled', icon: 'database',
        kicker: 'CHECK EVERY USER DATABASE',
        summary: 'TDE protects database files, logs and backups against offline access.',
        detail: 'Microsoft documents AES-256-CBC for service-managed TDE. There is no documented GCM switch. A customer-managed key changes who controls the key that protects the database key. It does not change the database encryption mode.',
        owner: 'Azure SQL administrator',
        actions: [
          'For Azure SQL Database, open each database resource and its Transparent data encryption page. Keep encryption enabled.',
          'Run the read-only check below in each user database, including those on Managed Instance. Investigate encryption states other than 3.',
          'If encryption is off, plan and enable TDE using the product instructions. Record whether Microsoft or your organisation manages the protector key.'
        ],
        verify: 'Each required user database reports encryption_state = 3. Record the key-management choice; do not describe it as a change to GCM.',
        sample: tdeSample,
        takeaway: 'Do not disable TDE to remove a CBC finding.',
        caption: 'TDE protects files at rest. It does not stop a permitted SQL query from returning readable data.',
        sources: ['tde', 'tdeState']
      },
      {
        id: 'server-tde', title: 'Check SQL Server TDE and key recovery', icon: 'server',
        kicker: 'CHECK ENCRYPTION AND RESTORE',
        summary: 'Keep TDE on and prove that you can restore a protected backup.',
        detail: 'SQL Server TDE does not expose a documented CBC/GCM switch. AES_256 selects an algorithm and key size, not GCM. You also need the right certificate or key to restore a TDE-protected backup on another server.',
        owner: 'SQL Server administrator',
        actions: [
          'Run the TDE check below in each user database. If required encryption is absent, follow the SQL Server TDE setup guide.',
          'For certificate-based TDE, back up the certificate and private key. Store them securely, apart from the database backup, with access limited to recovery staff.',
          'Restore a protected backup to an approved test instance using the recovery material. For external key management, test that recovery path instead.'
        ],
        verify: 'Record encryption_state = 3 and a successful test restore. A backup file without usable recovery keys is not a recovery plan.',
        sample: tdeSample,
        takeaway: 'Changing the key size does not change the cipher mode.',
        caption: 'Check that files are encrypted and that the recovery team can restore them.',
        sources: ['tdeKey', 'tdeState', 'tdeSetup']
      },
      {
        id: 'always-encrypted', title: 'Check which columns use Always Encrypted', icon: 'lock',
        kicker: 'CBC WITH A CHECK AGAINST TAMPERING',
        summary: 'Always Encrypted combines CBC with HMAC-SHA-256 authentication.',
        detail: 'Always Encrypted checks encrypted data for changes as part of its encrypt-then-MAC design. This differs from unauthenticated CBC. Prefer randomized encryption when your queries allow it. Deterministic encryption reveals when two values are equal. Secure enclaves do not switch CBC to GCM.',
        owner: 'Database and application owners',
        actions: [
          'Run the metadata query below to list encrypted columns and their encryption type. No rows means no visible Always Encrypted columns, not no sensitive data.',
          'Check who can use the column master key. Database administration alone should not grant access to the key where separation is required.',
          'Record why any column needs deterministic encryption. If Always Encrypted is not used, decide whether sensitive columns need it; do not enable it without testing queries.'
        ],
        verify: 'You have a column list, a key-access list and a reason for each deterministic column, or a recorded decision that this feature is not needed.',
        sample: {
          title: 'Read-only SQL: list Always Encrypted columns',
          code: `SELECT OBJECT_SCHEMA_NAME(object_id) AS schema_name,
       OBJECT_NAME(object_id) AS table_name,
       name AS column_name,
       encryption_type_desc, encryption_algorithm_name
FROM sys.columns
WHERE encryption_type IS NOT NULL;`,
          note: 'Run in each database with permission to view the relevant metadata. The query reports column settings, not whether an unauthorised user can use the external key.'
        },
        takeaway: 'Do not treat authenticated CBC as if it were bare CBC.',
        caption: 'Always Encrypted adds a keyed check against changes to the encrypted value.',
        sources: ['ae', 'aeSetup', 'oracle']
      },
      {
        id: 'application', title: 'Check encryption in application code', icon: 'code',
        kicker: 'INCLUDE CODE THAT RUNS BEFORE SQL',
        summary: 'Application code may use encryption that SQL settings cannot change.',
        detail: 'An application can encrypt a field with AES-GCM before storing it in SQL. That can avoid CBC for that field, but not for underlying TDE. The application must protect keys and must not reuse a GCM nonce with the same key.',
        owner: 'Application security and development teams',
        actions: [
          'List libraries and code paths that encrypt or decrypt database values, tokens or imported messages.',
          'For custom padded CBC, confirm that a keyed integrity check runs before decryption. If it does not, arrange a security review and a fix using a maintained authenticated-encryption library.',
          'Before adding application-side GCM, test key storage, unique nonces, rotation, recovery and the queries that will no longer work on readable values.'
        ],
        verify: 'The review names each library, its encryption scheme and its key owner. Unsafe decryption has a tracked fix, not just a firewall exception.',
        takeaway: 'SQL configuration cannot repair unsafe encryption code in an application.',
        caption: 'The application encrypts the field. SQL stores the encrypted bytes.',
        sources: ['oracle', 'security']
      }
    ]
  },
  {
    id: 'risk', label: 'Check the risk', eyebrow: 'DECIDE WHAT NEEDS FIXING',
    lead: 'Find the weakness.', accent: 'Fix the cause.',
    strapline: ['CBC alone proves little.', 'A reachable flaw needs action.'],
    heading: 'CHECK THESE THREE POINTS', diagram: 'oracle',
    scenes: [
      {
        id: 'oracle', title: 'Check for unsafe decryption', icon: 'activity',
        kicker: 'UNDERSTAND A PADDING ORACLE',
        summary: 'Different errors or timings can reveal data to an attacker.',
        detail: 'A padding oracle is a system that reveals whether altered encrypted data has valid padding. If an attacker can repeat that test, they may recover readable data without the key. An encrypted database file alone does not automatically give them this ability.',
        owner: 'Application security team',
        actions: [
          'Ask the reviewer to name the input an attacker can change and the code that decrypts it.',
          'Ask what response reveals the padding result: an error, a timing difference or another observable change.',
          'If a suspected oracle needs testing, authorise a controlled test outside production. If confirmed, patch or replace the unsafe decryption code.'
        ],
        verify: 'The report states the affected component, access needed, observed behaviour and fix. A CBC cipher name alone does not establish an oracle.',
        takeaway: 'Do not dismiss a confirmed flaw, but do not infer one from a mode name.',
        caption: 'A padding oracle leaks information through decryption responses, not by guessing the AES key.',
        sources: ['oracle']
      },
      {
        id: 'authentication', title: 'Reject changed data before decrypting it', icon: 'shield',
        kicker: 'USE A REVIEWED ENCRYPTION SCHEME',
        summary: 'Encryption hides data. Authentication checks whether it has changed.',
        detail: 'For padded CBC, Microsoft recommends checking the ciphertext with a keyed MAC or other suitable authentication before decryption. A MAC is a message authentication code. Correct verification prevents altered messages reaching the padding check. Hiding an error message alone may leave a timing leak.',
        owner: 'Development and security teams',
        actions: [
          'For application-owned encryption, use a maintained authenticated-encryption library rather than adding your own cryptographic scheme.',
          'Where CBC remains, have the implementation reviewed for verification before decryption, separate keys and constant-time checks.',
          'Retest with altered messages in the approved test environment. Do not assume TDE uses the same authenticated scheme as Always Encrypted.'
        ],
        verify: 'The review and tests show that unauthenticated changes are rejected without exposing padding results.',
        takeaway: 'TLS around an application does not fix that application decrypting data unsafely.',
        caption: 'Reject unauthenticated changes before the data reaches the CBC decryptor.',
        sources: ['oracle', 'ae']
      },
      {
        id: 'assessment', title: 'Keep an evidence-based finding', icon: 'search',
        kicker: 'STATE THE IMPACT AND THE REMEDY',
        summary: 'Separate a weak connection policy from a flaw in decryption code.',
        detail: 'These findings need different fixes. A CBC network suite calls for a connection-policy review. A padding oracle calls for a code or product fix. Native TDE use calls for an assessment of stored-data protection and the applicable policy, not an invented network attack.',
        owner: 'Security assessor and risk owner',
        actions: [
          'Record the product, version, encryption feature, attacker access and evidence behind the finding.',
          'Choose the matching action: change connection settings, fix decryption, or document the supported native encryption and its controls.',
          'Keep the retest result. If you accept a remaining risk, name the approver, reason, review date and upgrade plan.'
        ],
        verify: 'Someone else can follow the evidence from the finding to the change or approved exception.',
        takeaway: 'Close findings with evidence, not with a claim that every CBC use is safe.',
        caption: 'Name the affected feature, prove the risk and record the result of the fix.',
        sources: ['oracle', 'tlsCheck', 'tde', 'ae', 'govuk']
      }
    ]
  },
  {
    id: 'controls', label: 'Make changes', eyebrow: 'IMPLEMENT THE CHANGES YOU CONTROL',
    lead: 'Set the policy.', accent: 'Retest the application.',
    strapline: ['Use the steps for your product.', 'Do not copy settings blindly.'],
    heading: 'CONNECTIONS, KEYS AND COLUMNS', diagram: 'controls',
    scenes: [
      {
        id: 'connection', title: 'Require secure SQL connections', icon: 'network',
        kicker: 'TEST CLIENTS BEFORE ENFORCING SETTINGS',
        summary: 'Require encryption, validate the certificate and exclude CBC where you control the cipher policy.',
        detail: 'Use a supported driver and a trusted server certificate. With compatible Microsoft drivers, use Encrypt=Strict; otherwise use Encrypt=True;TrustServerCertificate=False. Neither setting alone proves GCM. In a managed service, change the controls you own; do not assume you can set its host policy.',
        owner: 'Platform and application owners',
        actions: [
          'Azure SQL Database: open the logical server > Security > Networking > Connectivity. Check the Minimum TLS Version and save the approved setting, at least TLS 1.2. Managed Instance already enforces TLS 1.2 or later. This baseline does not exclude CBC.',
          'Windows hosts you manage: back up the current policy. In Group Policy, open Computer Configuration > Administrative Templates > Network > SSL Configuration Settings > SSL Cipher Suite Order. Allow approved, supported GCM suites and remove CBC suites. Test all affected Schannel services and reboot in the change window.',
          'Azure SQL clients you manage: apply an approved GCM-only policy through the client operating system or TLS library where supported. This restricts those clients, not every possible client of the service. On Linux SQL Server, follow the release-specific Linux TLS guide rather than Windows policy steps.',
          'Open fresh connections from every application and inspect the selected cipher. In an authorised test, confirm that a CBC-only client fails wherever your policy is meant to block it. Roll back if required clients fail.'
        ],
        verify: 'Keep policy exports, driver settings and handshake results. Report whether you enforced the rule on the server, on named clients, or both.',
        takeaway: 'A minimum of TLS 1.2 is not a GCM-only setting.',
        caption: 'Require encryption and a trusted certificate, then check the selected TLS cipher.',
        sources: ['connectivity', 'miTls', 'windowsTls', 'linuxTls', 'security', 'tds', 'tlsCheck', 'ncsc']
      },
      {
        id: 'keys', title: 'Limit who can use encryption keys', icon: 'key',
        kicker: 'CHANGE KEY MANAGEMENT ONLY FOR A CLEAR NEED',
        summary: 'Use customer-managed keys when policy requires your organisation to control them.',
        detail: 'Customer-managed TDE keys let you control key access, rotation and revocation. They do not replace CBC with GCM or fix a padding oracle. Losing access to a required key can make a database unavailable. A CBC finding alone is not a reason to migrate keys.',
        owner: 'Key custodian and database administrator',
        actions: [
          'Record the current TDE protector and who can administer it. If service-managed keys meet policy, keep them and record that decision.',
          'If you need customer-managed keys, follow the TDE instructions for your SQL service. Set the required service identity permissions, restrict human access, and enable the documented recovery protections.',
          'Test access, rotation and recovery outside production. Confirm that the service can still read the key and the database after each planned change.'
        ],
        verify: 'Keep the key-access review and recovery test. Record explicitly that the database encryption mode has not changed.',
        takeaway: 'Protecting a key and fixing a cipher weakness are different tasks.',
        caption: 'The protector key guards the database key. It does not choose a new page-encryption mode.',
        sources: ['tde', 'tdeSetup', 'oracle']
      },
      {
        id: 'columns', title: 'Protect columns from users who do not need them', icon: 'lock',
        kicker: 'USE ALWAYS ENCRYPTED WHEN THIS SEPARATION IS NEEDED',
        summary: 'Database access should not automatically grant access to every readable value.',
        detail: 'Always Encrypted can protect selected values from database administrators who cannot use the external key. It needs application and query testing. Standard Always Encrypted decrypts in the client; secure enclaves use a different protected processing boundary. Both retain CBC in the documented scheme.',
        owner: 'Application owner, database administrator and key custodian',
        actions: [
          'On a test database, identify the sensitive columns and the people or services that must read them.',
          'In SSMS, right-click the table > Encrypt Columns. Choose the columns, prefer randomized encryption where queries allow it, and select an approved key store. Review the generated changes before running them.',
          'Configure the application driver for Always Encrypted and grant only the needed key permissions. Test reads and writes with the application identity, then test a database user who cannot use the key. Avoid reusing a cached key during the negative test.'
        ],
        verify: 'The application can perform its required work. A separate client without key access cannot decrypt the protected values.',
        takeaway: 'TDE alone does not keep readable data from an authorised database administrator.',
        caption: 'Test two identities: one allowed to decrypt, and one that must not decrypt.',
        sources: ['ae', 'aeSetup', 'security']
      }
    ]
  },
  {
    id: 'defence', label: 'Restrict access', eyebrow: 'REDUCE WHO CAN REACH AND READ THE DATA',
    lead: 'Restrict access.', accent: 'Watch for misuse.',
    strapline: ['Keep these controls as well.', 'They do not repair unsafe encryption.'],
    heading: 'NETWORK, IDENTITY AND OPERATIONS', diagram: 'defence',
    scenes: [
      {
        id: 'network', title: 'Close network routes you do not need', icon: 'network',
        kicker: 'TEST PRIVATE ACCESS BEFORE BLOCKING PUBLIC ACCESS',
        summary: 'Creating a private endpoint does not, by itself, disable public access.',
        detail: 'Use private access where your service design allows it. Keep TLS and sign-in controls on private routes too. Azure SQL Database, Managed Instance and SQL Server have different network settings; do not apply a logical-server firewall procedure to all three.',
        owner: 'Network team and service owner',
        actions: [
          'Azure SQL Database: on the logical server, open Security > Networking > Private access. Create or check the private endpoint and DNS, then test each application over that route.',
          'Once private access works, set Public network access to Disabled on the Public access tab and save. If public access is required, use Selected networks, narrow the allowed sources and record why.',
          'For Managed Instance or self-managed SQL, restrict the supported endpoint, network and host-firewall rules. Test from an allowed application and from an unapproved network.'
        ],
        verify: 'Approved applications still connect. The unapproved network cannot connect. Keep the network settings and both test results.',
        takeaway: 'A private endpoint is useful only when unwanted routes are also closed.',
        caption: 'Check that approved routes work and unapproved routes fail.',
        sources: ['privateLink', 'connectivity', 'security']
      },
      {
        id: 'identity', title: 'Give each identity only the access it needs', icon: 'people',
        kicker: 'SEPARATE APPLICATIONS, ADMINISTRATORS AND KEYS',
        summary: 'Use managed identities where supported and remove routine administrator access from applications.',
        detail: 'A stolen account that can query readable data may not need to attack encryption. Azure resource roles, SQL database permissions and external-key permissions are separate. Check all three. For human access, use MFA and Conditional Access where supported.',
        owner: 'Identity team and database administrator',
        actions: [
          'Give each application its own identity. Use a managed identity and Entra sign-in where supported, then grant a database role limited to its required work.',
          'Remove unnecessary db_owner, sysadmin and broad key permissions from application identities after testing. Review privileged human access separately.',
          'Test required operations with the application identity. Test that it cannot read unrelated data, change permissions or use keys outside its role.'
        ],
        verify: 'Keep a permissions list and both allowed-operation and denied-operation test results. Confirm human administrators use the agreed strong sign-in controls.',
        takeaway: 'Encryption does not compensate for an account that can already read everything.',
        caption: 'Check SQL permissions, Azure administration rights and key permissions separately.',
        sources: ['security']
      },
      {
        id: 'operations', title: 'Keep logs, patch and test recovery', icon: 'activity',
        kicker: 'MAKE THE CONTROLS OPERATE IN PRACTICE',
        summary: 'Assign someone to act on alerts and keep proof that backups restore.',
        detail: 'Network restrictions and strong sign-in reduce opportunities to attack. They do not replace a fix for a confirmed padding oracle. Keep SQL, drivers and encryption libraries supported. Use parameterised queries and protect exports as well as database backups.',
        owner: 'Service operations and application teams',
        actions: [
          'Enable SQL auditing to an approved destination. Configure Defender for SQL or your agreed monitoring service, and send alerts to a named team.',
          'In a test environment, trigger an approved test event and confirm that the team receives it. Set patch dates for SQL, drivers and encryption libraries.',
          'Test a backup restore, including key recovery. Check access to exported files: a BACPAC export of a TDE-protected database is not automatically encrypted by TDE.'
        ],
        verify: 'Keep a received test alert, a patch plan and a restore result. Track confirmed decryption flaws as fixes, not just monitoring actions.',
        takeaway: 'Do not call a control complete until someone has tested its result.',
        caption: 'Check that alerts arrive, patches have owners and backups can be restored.',
        sources: ['security', 'oracle', 'tde']
      }
    ]
  },
  {
    id: 'guidance', label: 'UK requirements', eyebrow: 'FINISH WITH THE POLICY AND THE EVIDENCE',
    lead: 'Meet the actual rule.', accent: 'Not a blanket CBC ban.',
    strapline: ['Prefer modern encryption.', 'Keep a clear decision record.'],
    heading: 'WHAT THE PUBLIC GUIDANCE REQUIRES', diagram: 'guidance',
    scenes: [
      {
        id: 'ncsc', title: 'Follow NCSC advice on TLS', icon: 'document',
        kicker: 'USE GCM WHEN CLIENT AND SERVER SUPPORT IT',
        summary: 'NCSC prefers AES-GCM and retains a limited TLS 1.2 CBC compatibility profile.',
        detail: 'The published TLS guidance includes TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256 when AES-GCM is not supported. That is not a reason to keep CBC where GCM works. Nor is the TLS profile an approval of a particular SQL TDE implementation.',
        owner: 'Security lead',
        actions: [
          'Compare your connection target and test results with the current NCSC TLS profiles.',
          'Where CBC is needed for compatibility, record the affected client, why GCM cannot be used, the upgrade owner and a review date.',
          'Plan the move to TLS 1.3 where supported. Keep that plan separate from the decision to retain native TDE.'
        ],
        verify: 'Your record distinguishes the preferred TLS profile, any compatibility exception and the separate database-file encryption decision.',
        takeaway: 'NCSC guidance does not ban every use of CBC.',
        caption: 'GCM is preferred. The stated CBC profile is a compatibility option, not the first choice.',
        sources: ['ncsc', 'tde']
      },
      {
        id: 'policy', title: 'Check your contract and departmental rules', icon: 'scale',
        kicker: 'IDENTIFY THE RULE THAT APPLIES TO YOU',
        summary: 'Public guidance does not override a stricter contract or local security policy.',
        detail: 'The GOV.UK Service Manual says security measures must be proportionate to risk. Its guidance covers OFFICIAL information. Seek specialist departmental advice for SECRET or TOP SECRET. NIST defines CBC as a confidentiality mode; that does not certify every product or use.',
        owner: 'Contract owner and named risk owner',
        actions: [
          'Record the data classification and the exact encryption clause in your contract, sector rules or departmental policy.',
          'If someone requires removal of all CBC, ask which clause requires it and whether it covers TLS, stored data, application encryption or all three.',
          'Where a native SQL feature cannot meet that rule, seek written approval for an exception or an approved alternative before claiming compliance.'
        ],
        verify: 'Keep the clause, its scope and the decision made by the authorised risk owner. Do not use this guide as a compliance certificate.',
        takeaway: 'A local requirement can be stricter than the public guidance cited here.',
        caption: 'Record the applicable clause and who has authority to approve the decision.',
        sources: ['govuk', 'nist', 'ncsc']
      },
      {
        id: 'decision', title: 'Keep TDE. Improve TLS. Record the decision.', icon: 'check',
        kicker: 'YOU DO NOT NEED TO REMOVE EVERY USE OF CBC',
        summary: 'Complete the checks and fixes. Retain supported encryption and review any exception.',
        detail: 'The cited public GOV.UK and NCSC guidance does not impose a blanket requirement to remove CBC from every SQL feature. Keep TDE, prefer modern TLS and fix confirmed weaknesses. Your contract or local policy may require more. The aim is to protect the data and prove the controls work.',
        owner: 'Service owner and risk owner',
        actions: [
          'Keep the SQL inventory, selected TLS cipher results, TDE checks, and access tests. Include column and application-encryption checks where those features apply.',
          'Record completed fixes and any remaining limits. Give each exception an owner, approval, review date and an upgrade plan where needed.',
          'Have the service and risk owners approve the record. Recheck it when SQL, drivers, network routes, data use or policy changes.'
        ],
        verify: 'The signed record shows what you checked, what you changed, what remains and why. It does not claim the entire SQL platform is CBC-free.',
        takeaway: 'Removal of CBC from every SQL feature is not a current blanket mandate in the public UK guidance cited here.',
        caption: 'Keep the evidence of working controls. Do not switch off useful encryption to remove a mode name.',
        sources: ['tls', 'tde', 'ae', 'oracle', 'ncsc', 'govuk']
      }
    ]
  }
];
