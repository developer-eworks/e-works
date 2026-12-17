"use client";

import { useState } from "react";
import { ServiceOffering } from "@/components/website/home/service-offering";
import {
	type ServiceOffering as ServiceOfferingData,
	serviceOfferings,
} from "@/data/website/services";

export function ServicesGrid() {
	const [activeId, setActiveId] = useState<ServiceOfferingData["id"]>(
		serviceOfferings[0].id,
	);

	return (
		<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
			{serviceOfferings.map((offering) => (
				<ServiceOffering
					active={activeId === offering.id}
					key={offering.id}
					offering={offering}
					onActivate={() => setActiveId(offering.id)}
					reducedMotion={false}
				/>
			))}
		</div>
	);
}
