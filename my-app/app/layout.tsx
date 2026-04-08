
import React from 'react';
import {BaseLayout} from "@/widgets/BaseLayout";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body >
      <BaseLayout>
          {children}
      </BaseLayout>

      </body>
    </html>
  );
}
