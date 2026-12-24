// import { cookies } from "next/headers";
// import { NextResponse } from "next/server";

// // const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5005";
// const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");
// // function decodeJwtPayload(token) {
// //   try {
// //     const payload = token.split(".")[1];
// //     if (!payload) return {};
// //     const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
// //     return JSON.parse(Buffer.from(normalized, "base64").toString("utf8"));
// //   } catch {
// //     return {};
// //   }
// // }

// async function fetchBackendMe(cookieHeader) {
//   try {
//     const res = await fetch(`${API_BASE}/api/auth/me`, {
//       headers: {
//         Accept: "application/json",
//         ...(cookieHeader ? { cookie: cookieHeader } : {}),
//       },
//       cache: "no-store",
//     });
//     if (!res.ok) return null;
//     const data = await res.json();
//     const user = data?.user || data?.data || null;
//     if (!user) return null;
//     return {
//       authenticated: true,
//       user: {
//         id: user.id || user._id || "",
//         name: user.name || user.fullName || user.username || "finUnique User",
//         email: user.email || "",
//         mobile: user.mobileNumber || user.mobile || user.phone_number || "",
//         avatar: user.avatar || user.ownerPhoto || null,
//       },
//     };
//   } catch {
//     return null;
//   }
// }

// // export async function GET() {

// export async function GET() {
//   const cookieStore = await cookies();
//   const token = cookieStore.get("token")?.value;

//   if (!token) {
//     return NextResponse.json(
//       { authenticated: false },
//       { status: 401 }
//     );
//   }

//   if (!API_BASE) {
//     return NextResponse.json(
//       {
//         authenticated: false,
//         message: "Backend API is not configured.",
//       },
//       { status: 503 }
//     );
//   }

//   const backendSession = await fetchBackendMe(`token=${token}`);

//   if (!backendSession) {
//     return NextResponse.json(
//       { authenticated: false },
//       { status: 401 }
//     );
//   }

//   return NextResponse.json(backendSession);
// }

//   const cookieStore = await cookies();
//   const token = cookieStore.get("token")?.value;
//   const legacy = cookieStore.get("finunique_session")?.value;
//   const cookieHeader = cookieStore
//     .getAll()
//     .map((c) => `${c.name}=${c.value}`)
//     .join("; ");

//   if (token) {
//     const backendSession = await fetchBackendMe(cookieHeader);
//     if (backendSession) return NextResponse.json(backendSession);

//     const claims = decodeJwtPayload(token);
//     return NextResponse.json({
//       authenticated: true,
//       user: {
//         id: claims.id || claims._id || "",
//         name: claims.name || claims.fullName || claims.username || "finUnique User",
//         email: claims.email || "",
//         mobile: claims.mobileNumber || claims.mobile || claims.phone_number || "",
//         avatar: claims.avatar || null,
//       },
//     });
//   }

//   if (legacy) {
//     const claims = decodeJwtPayload(legacy);
//     const verifiedMobile = legacy.startsWith("verified-mobile:")
//       ? legacy.slice("verified-mobile:".length)
//       : "";
//     return NextResponse.json({
//       authenticated: true,
//       user: {
//         name: claims.name || claims.fullName || claims.username || "finUnique User",
//         email: claims.email || "",
//         mobile: claims.mobileNumber || claims.mobile || claims.phone_number || verifiedMobile,
//         avatar: claims.avatar || null,
//       },
//     });
//   }

//   return NextResponse.json({ authenticated: false }, { status: 401 });


import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");

async function fetchBackendMe(cookieHeader) {
  try {
    const res = await fetch(`${API_BASE}/api/auth/me`, {
      headers: {
        Accept: "application/json",
        ...(cookieHeader ? { cookie: cookieHeader } : {}),
      },
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = await res.json();
    const user = data?.user || data?.data || null;

    if (!user) return null;

    return {
      authenticated: true,
      user: {
        id: user.id || user._id || "",
        name: user.name || user.fullName || user.username || "finUnique User",
        email: user.email || "",
        mobile: user.mobileNumber || user.mobile || user.phone_number || "",
        avatar: user.avatar || user.ownerPhoto || null,
      },
    };
  } catch {
    return null;
  }
}

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return NextResponse.json(
      { authenticated: false },
      { status: 200 }
    );
  }

  if (!API_BASE) {
    return NextResponse.json(
      {
        authenticated: false,
        message: "Backend API is not configured.",
      },
      { status: 503 }
    );
  }

  const backendSession = await fetchBackendMe(`token=${token}`);

  if (!backendSession) {
    return NextResponse.json(
      { authenticated: false },
      { status: 200 }
    );
  }

  return NextResponse.json(backendSession);
}
