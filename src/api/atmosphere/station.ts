import Service from '@/service'
import { Feature } from 'ol'
import { Geometry, Point } from 'ol/geom'

enum Api {
	stationUrl = '/stations.json',
	waterStationUrl = '/station/list',
}

export async function getAirStations() {
	return await Service.get({
		baseURL: '',
		url: Api.stationUrl,
		data: {
			type: 1,
		},
	}).then((res) => {
		const features: Feature<Geometry>[] = []
		res.data.forEach((element) => {
			const feature = new Feature(new Point([element['lng'], element['lat']]))
			feature.set('name', element['name'])
			feature.set('bh', element['bh'])
			features.push(feature)
		})

		return features
	})
}

export async function getRiverSections(type: number) {
	let features: Feature[] = []
	await Service.post({
		url: Api.waterStationUrl,
		data: {
			type,
		},
	}).then((res) => {
		const records = res.data.info.records
		console.log('records', records)
		for (let i = 0; i < records.length; i++) {
			const longitude = 113.1205
			const latitude = 23.21215
			const feature = new Feature(
				new Point([longitude || records[i].longitude, latitude || records[i].latitude])
			)
			feature.set('id', records[i].id)
			feature.set('name', records[i].name)
			feature.set('code', records[i].code)
			feature.set('altitude', records[i].altitude)
			feature.set('type', records[i].type)
			feature.set('level', records[i].level)
			feature.set('detail', records[i].siteId)
			features.push(feature)
		}
	})
	return features
}
