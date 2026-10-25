import { useBlockProps } from '@wordpress/block-editor';

export default function save({ attributes }) {
    const { title, description } = attributes;

    return (
        <div id="card" {...useBlockProps.save({ className: 'p-6 rounded-xl bg-white shadow-md border border-zinc-200' })}>
            <h3 className="text-xl font-semibold text-zinc-900 mb-2">{title}</h3>
            <p className="text-zinc-600 text-sm leading-relaxed">{description}</p>
        </div>
    );
}
