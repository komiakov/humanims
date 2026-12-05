import Button from "@/components/shared/button/button";
import PageHeader from "@/components/shared/page-header/page-header";

export default function OverviewPage() {
  return (
    <PageHeader
      title="Overview"
      description="Manage your workspace overview."
      action={
        <Button
          iconLeft="solar:widget-add-linear"
          variant="secondary"
          disabled
        />
      }
    />
  );
}
