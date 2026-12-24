"use client";

import dynamic from "next/dynamic";

const ClientOnly = dynamic(() => import("@/components/AppShell"), { ssr: false });

export default ClientOnly;
