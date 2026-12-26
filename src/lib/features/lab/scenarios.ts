import type { LabScenarioId, LocalizedText } from '$lib/content/schema';

export type SimulationConditionOutcome = 'pass' | 'blocked';

export interface LabStage {
	id: string;
	label: LocalizedText;
	description: LocalizedText;
	passDetail: LocalizedText;
	blockedDetail?: LocalizedText;
}

export interface LabCondition {
	id: string;
	outcome: SimulationConditionOutcome;
	label: LocalizedText;
	summary: LocalizedText;
	/** Zero-based index of the stage that blocks the pipeline when outcome is 'blocked'. */
	blockAtStageIndex?: number;
	resultTitle: LocalizedText;
	resultMessage: LocalizedText;
}

export interface LabScenario {
	id: LabScenarioId;
	title: LocalizedText;
	subtitle: LocalizedText;
	disclaimer: LocalizedText;
	relatedCaseSlug: string;
	stages: LabStage[];
	conditions: LabCondition[];
}

export const DEFAULT_SCENARIO_ID: LabScenarioId = 'release';

export const labScenarios: Record<LabScenarioId, LabScenario> = {
	release: {
		id: 'release',
		title: {
			en: 'Ship a release',
			id: 'Rilis perangkat lunak'
		},
		subtitle: {
			en: 'Trace how automated tests and security gates protect production deployments.',
			id: 'Lihat bagaimana tes otomatis dan gerbang keamanan melindungi deployment produksi.'
		},
		disclaimer: {
			en: 'Illustrative / synthetic demo — models delivery concepts, not live production telemetry.',
			id: 'Demo ilustratif / sintetis — memodelkan konsep pengiriman, bukan telemetri produksi langsung.'
		},
		relatedCaseSlug: 'automated-software-delivery',
		stages: [
			{
				id: 'source',
				label: { en: 'Source', id: 'Source' },
				description: {
					en: 'Commit pushed to protected release branch.',
					id: 'Commit dikirim ke branch rilis terlindungi.'
				},
				passDetail: {
					en: 'Change verified and queued for CI build.',
					id: 'Perubahan terverifikasi dan masuk antrean build CI.'
				}
			},
			{
				id: 'tests',
				label: { en: 'Tests', id: 'Tests' },
				description: {
					en: 'Automated unit and integration suites execute in containers.',
					id: 'Pengujian unit dan integrasi otomatis berjalan dalam kontainer.'
				},
				passDetail: {
					en: 'All container test suites completed cleanly.',
					id: 'Seluruh pengujian dalam kontainer selesai tanpa gagal.'
				}
			},
			{
				id: 'security',
				label: { en: 'Security', id: 'Security' },
				description: {
					en: 'Static analysis and dependency vulnerability scan.',
					id: 'Analisis statis dan pemindaian kerentanan dependensi.'
				},
				passDetail: {
					en: 'No blocking vulnerabilities detected by security gate.',
					id: 'Tidak ada kerentanan kritis yang ditemukan gerbang keamanan.'
				},
				blockedDetail: {
					en: 'Security gate caught a critical dependency advisory and halted promotion.',
					id: 'Gerbang keamanan menemukan kerentanan kritis pada dependensi dan menghentikan promosi rilis.'
				}
			},
			{
				id: 'release',
				label: { en: 'Release', id: 'Release' },
				description: {
					en: 'Versioned container image rolled out to runtime.',
					id: 'Image kontainer berversi di-rollout ke lingkungan runtime.'
				},
				passDetail: {
					en: 'Artifact promoted through repeatable deployment step.',
					id: 'Artefak dipromosikan melalui langkah deployment terstandar.'
				}
			},
			{
				id: 'observe',
				label: { en: 'Observe', id: 'Observe' },
				description: {
					en: 'Post-release health checks and runtime monitoring.',
					id: 'Pemeriksaan kesehatan pasca-rilis dan monitoring runtime.'
				},
				passDetail: {
					en: 'Service health checks report nominal status.',
					id: 'Pemeriksaan kesehatan layanan melaporkan status normal.'
				}
			}
		],
		conditions: [
			{
				id: 'all-checks-pass',
				outcome: 'pass',
				label: {
					en: 'All checks pass',
					id: 'Semua cek lolos'
				},
				summary: {
					en: 'Build passes automated tests and security scans cleanly.',
					id: 'Build melewati tes otomatis dan pemindaian keamanan tanpa masalah.'
				},
				resultTitle: {
					en: 'Release completed safely',
					id: 'Rilis selesai dengan aman'
				},
				resultMessage: {
					en: 'Every automated gate passed, allowing a predictable container rollout and live health confirmation.',
					id: 'Seluruh gerbang otomatis lolos sehingga rollout kontainer berjalan terprediksi dan terkonfirmasi sehat.'
				}
			},
			{
				id: 'security-issue-found',
				outcome: 'blocked',
				label: {
					en: 'Security issue found',
					id: 'Masalah keamanan ditemukan'
				},
				summary: {
					en: 'Dependency scanner flags a vulnerable package before deployment.',
					id: 'Pemindai dependensi menandai paket rentan sebelum deployment.'
				},
				blockAtStageIndex: 2,
				resultTitle: {
					en: 'Stopped at Security gate',
					id: 'Dihentikan di gerbang Security'
				},
				resultMessage: {
					en: 'The release was intentionally blocked before reaching production. Remediate the flagged finding and rerun the pipeline.',
					id: 'Rilis sengaja ditahan sebelum mencapai produksi. Perbaiki temuan keamanan lalu jalankan ulang pipeline.'
				}
			}
		]
	},
	iot: {
		id: 'iot',
		title: {
			en: 'Connect devices',
			id: 'Hubungkan perangkat'
		},
		subtitle: {
			en: 'Inspect how encrypted telemetry is validated before reaching time-series storage.',
			id: 'Tinjau bagaimana telemetri terenkripsi divalidasi sebelum masuk penyimpanan time-series.'
		},
		disclaimer: {
			en: 'Illustrative / synthetic demo — models telemetry flow, not connected field hardware.',
			id: 'Demo ilustratif / sintetis — memodelkan alur telemetri, bukan perangkat keras lapangan nyata.'
		},
		relatedCaseSlug: 'real-time-iot-monitoring',
		stages: [
			{
				id: 'device',
				label: { en: 'Device', id: 'Device' },
				description: {
					en: 'Remote sensor packages operational readings.',
					id: 'Sensor jarak jauh mengemas pembacaan operasional.'
				},
				passDetail: {
					en: 'Payload signed and encrypted on device boundary.',
					id: 'Payload ditandatangani dan dienkripsi di batas perangkat.'
				}
			},
			{
				id: 'mqtt',
				label: { en: 'MQTT', id: 'MQTT' },
				description: {
					en: 'Encrypted broker ingests telemetry over isolated topics.',
					id: 'Broker terenkripsi menerima telemetri melalui topik terisolasi.'
				},
				passDetail: {
					en: 'TLS transport handshake and topic ACL succeeded.',
					id: 'Handshake TLS dan otorisasi topik berhasil.'
				}
			},
			{
				id: 'validation',
				label: { en: 'Validation', id: 'Validation' },
				description: {
					en: 'Schema and privacy rules inspect payload in buffer.',
					id: 'Aturan skema dan privasi memeriksa payload di buffer.'
				},
				passDetail: {
					en: 'Schema valid and identifiers scoped for privacy.',
					id: 'Skema valid dan identitas disamarkan sesuai batas privasi.'
				},
				blockedDetail: {
					en: 'Malformed reading rejected at Validation before writing to InfluxDB.',
					id: 'Pembacaan tidak valid ditolak di tahap Validation sebelum menulis ke InfluxDB.'
				}
			},
			{
				id: 'store',
				label: { en: 'Store', id: 'Store' },
				description: {
					en: 'Validated metrics persist in time-series storage.',
					id: 'Metrik tervalidasi disimpan dalam database time-series.'
				},
				passDetail: {
					en: 'Clean measurement written to time-series store.',
					id: 'Pengukuran bersih berhasil ditulis ke penyimpanan time-series.'
				}
			},
			{
				id: 'monitor',
				label: { en: 'Monitor', id: 'Monitor' },
				description: {
					en: 'Operators view privacy-scoped trends in real time.',
					id: 'Operator memantau tren berbatas privasi secara real-time.'
				},
				passDetail: {
					en: 'Monitoring dashboard updated with verified signal.',
					id: 'Dashboard pemantauan diperbarui dengan sinyal terverifikasi.'
				}
			}
		],
		conditions: [
			{
				id: 'valid-payload',
				outcome: 'pass',
				label: {
					en: 'Valid payload',
					id: 'Payload valid'
				},
				summary: {
					en: 'Sensor sends a properly encrypted, schema-compliant reading.',
					id: 'Sensor mengirim pembacaan terenkripsi yang sesuai skema.'
				},
				resultTitle: {
					en: 'Telemetry stored & visible',
					id: 'Telemetri tersimpan & tampil'
				},
				resultMessage: {
					en: 'The reading passed transport and validation checks, preserving clean time-series analytics.',
					id: 'Pembacaan melewati pemeriksaan transport dan validasi sehingga analitik time-series tetap bersih.'
				}
			},
			{
				id: 'invalid-payload',
				outcome: 'blocked',
				label: {
					en: 'Invalid payload',
					id: 'Payload tidak valid'
				},
				summary: {
					en: 'Corrupted or missing field arrives from a noisy remote link.',
					id: 'Data rusak atau field hilang diterima dari koneksi lapangan yang tidak stabil.'
				},
				blockAtStageIndex: 2,
				resultTitle: {
					en: 'Quarantined at Validation',
					id: 'Dikaratina di tahap Validation'
				},
				resultMessage: {
					en: 'Storage and dashboards stayed protected because the malformed payload was flagged before persistence.',
					id: 'Penyimpanan dan dashboard tetap terlindungi karena payload bermasalah ditandai sebelum disimpan.'
				}
			}
		]
	},
	competition: {
		id: 'competition',
		title: {
			en: 'Automate a competition',
			id: 'Otomasi kompetisi'
		},
		subtitle: {
			en: 'Follow how community submissions become verified rankings and instant certificates.',
			id: 'Ikuti bagaimana input komunitas menjadi peringkat terverifikasi dan sertifikat instan.'
		},
		disclaimer: {
			en: 'Illustrative / synthetic demo — models grassroots workflow automation with sample steps.',
			id: 'Demo ilustratif / sintetis — memodelkan otomasi alur komunitas dengan langkah contoh.'
		},
		relatedCaseSlug: 'grassroots-competition-automation',
		stages: [
			{
				id: 'submission',
				label: { en: 'Submission', id: 'Submission' },
				description: {
					en: 'Participants register through lightweight community intake.',
					id: 'Peserta mendaftar melalui alur input komunitas yang ringan.'
				},
				passDetail: {
					en: 'Submission captured without complex portal steps.',
					id: 'Pendaftaran tercatat tanpa langkah portal yang rumit.'
				}
			},
			{
				id: 'sync',
				label: { en: 'Sync', id: 'Sync' },
				description: {
					en: 'Entries and judge updates synchronize in real time.',
					id: 'Data peserta dan pembaruan juri disinkronkan real-time.'
				},
				passDetail: {
					en: 'Unified roster updated across volunteer views.',
					id: 'Daftar peserta terpadu diperbarui di tampilan relawan.'
				}
			},
			{
				id: 'review',
				label: { en: 'Review', id: 'Review' },
				description: {
					en: 'Automated completeness check flags missing details.',
					id: 'Pemeriksaan kelengkapan otomatis menandai data yang kurang.'
				},
				passDetail: {
					en: 'All required participant details confirmed complete.',
					id: 'Seluruh data wajib peserta terkonfirmasi lengkap.'
				},
				blockedDetail: {
					en: 'Missing participant data paused publication pending organizer verification.',
					id: 'Data peserta yang belum lengkap menunda publikasi menunggu verifikasi panitia.'
				}
			},
			{
				id: 'results',
				label: { en: 'Results', id: 'Results' },
				description: {
					en: 'Live ranking publishes verified competition scores.',
					id: 'Peringkat langsung mempublikasikan skor kompetisi terverifikasi.'
				},
				passDetail: {
					en: 'Rankings calculated and published automatically.',
					id: 'Peringkat dihitung dan dipublikasikan secara otomatis.'
				}
			},
			{
				id: 'certificate',
				label: { en: 'Certificate', id: 'Certificate' },
				description: {
					en: 'Digital certificates generated for direct access.',
					id: 'Sertifikat digital dibuat untuk akses langsung peserta.'
				},
				passDetail: {
					en: 'Certificates ready with zero manual post-event recap.',
					id: 'Sertifikat siap diakses tanpa rekap manual pasca-acara.'
				}
			}
		],
		conditions: [
			{
				id: 'records-ready',
				outcome: 'pass',
				label: {
					en: 'Records ready',
					id: 'Data lengkap'
				},
				summary: {
					en: 'All participant entries and judge scores are complete.',
					id: 'Seluruh data peserta dan nilai juri sudah lengkap.'
				},
				resultTitle: {
					en: 'Results & certificates live',
					id: 'Hasil & sertifikat langsung terbit'
				},
				resultMessage: {
					en: 'Live rankings and digital certificates are distributed immediately with no manual spreadsheet recap.',
					id: 'Peringkat langsung dan sertifikat digital didistribusikan seketika tanpa rekap spreadsheet manual.'
				}
			},
			{
				id: 'missing-participant-data',
				outcome: 'blocked',
				label: {
					en: 'Missing participant data',
					id: 'Data peserta kurang'
				},
				summary: {
					en: 'An entry lacks verified identity or score assignment.',
					id: 'Ada entri yang belum memiliki identitas lengkap atau penetapan skor.'
				},
				blockAtStageIndex: 2,
				resultTitle: {
					en: 'Paused at Review checkpoint',
					id: 'Dijeda di titik tinjau Review'
				},
				resultMessage: {
					en: 'Publication waits until organizers verify the incomplete record, preventing wrong rankings or certificates.',
					id: 'Publikasi menunggu panitia memverifikasi data yang kurang agar peringkat dan sertifikat tidak keliru.'
				}
			}
		]
	}
};

export const labScenarioOrder: LabScenarioId[] = ['release', 'iot', 'competition'];

export function resolveScenarioId(candidate?: string | null): LabScenarioId {
	if (candidate && candidate in labScenarios) {
		return candidate as LabScenarioId;
	}
	return DEFAULT_SCENARIO_ID;
}

export function getLabScenario(candidate?: string | null): LabScenario {
	return labScenarios[resolveScenarioId(candidate)];
}
